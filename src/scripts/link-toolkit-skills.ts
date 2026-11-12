#!/usr/bin/env bun

import type { Dirent } from "node:fs";
import {
  lstat,
  mkdir,
  readdir,
  readlink,
  symlink,
  unlink,
} from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";

export type LinkResult = {
  linked: string[];
  unchanged: string[];
  removed: string[];
  conflicts: string[];
};

/** Link toolkit skills individually without replacing unrelated destinations. */
export async function linkSkills(
  sourceDir: string,
  targetDir: string,
): Promise<LinkResult> {
  const result: LinkResult = {
    linked: [],
    unchanged: [],
    removed: [],
    conflicts: [],
  };
  const sourceRoot = resolve(sourceDir);
  let entries: Dirent[];
  try {
    entries = await readdir(sourceRoot, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return result;
    throw error;
  }

  const skills: string[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    try {
      await lstat(join(sourceRoot, entry.name, "SKILL.md"));
      skills.push(entry.name);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  skills.sort((a, b) => a.localeCompare(b));

  await mkdir(targetDir, { recursive: true });
  const targetRoot = resolve(targetDir);
  for (const name of skills) {
    const source = join(sourceRoot, name);
    const target = join(targetRoot, name);
    const linkTarget = relative(dirname(target), source);
    try {
      const targetStat = await lstat(target);
      if (targetStat.isSymbolicLink()) {
        const existingTarget = resolve(dirname(target), await readlink(target));
        if (existingTarget === source) {
          result.unchanged.push(name);
          continue;
        }
      }
      result.conflicts.push(name);
      continue;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }

    await symlink(linkTarget, target, "dir");
    result.linked.push(name);
  }

  const currentSkills = new Set(skills);
  const linkedEntries = await readdir(targetRoot, { withFileTypes: true });
  for (const entry of linkedEntries) {
    if (currentSkills.has(entry.name) || !entry.isSymbolicLink()) continue;
    const target = join(targetRoot, entry.name);
    const existingTarget = resolve(dirname(target), await readlink(target));
    if (dirname(existingTarget) !== sourceRoot) continue;
    await unlink(target);
    result.removed.push(entry.name);
  }

  return result;
}

if (import.meta.main) {
  const root = process.cwd();
  const sourceDir = join(
    root,
    "node_modules",
    "agent-skills-toolkit",
    "skills",
  );
  const targetDir = join(root, ".agents", "skills");

  try {
    const result = await linkSkills(sourceDir, targetDir);
    for (const name of result.linked)
      console.log(`Linked toolkit skill: ${name}`);
    for (const name of result.unchanged) console.log(`Already linked: ${name}`);
    for (const name of result.removed)
      console.log(`Removed stale toolkit link: ${name}`);
    for (const name of result.conflicts) {
      console.error(
        `Skipped existing .agents/skills/${name}; it is not this toolkit link.`,
      );
    }
    if (result.conflicts.length > 0) process.exitCode = 1;
    if (
      result.linked.length === 0 &&
      result.unchanged.length === 0 &&
      result.removed.length === 0
    ) {
      console.log("No toolkit skills found to link.");
    }
  } catch (error) {
    console.error(`Unable to link toolkit skills: ${(error as Error).message}`);
    process.exitCode = 1;
  }
}
