import { afterEach, beforeEach, expect, test } from "bun:test";
import {
  mkdir,
  mkdtemp,
  readlink,
  readdir,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { linkSkills } from "../../src/scripts/link-toolkit-skills.ts";

let root: string;
let source: string;
let target: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "link-toolkit-skills-"));
  source = join(root, "toolkit", "skills");
  target = join(root, ".agents", "skills");
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

async function addSkill(name: string): Promise<void> {
  const dir = join(source, name);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "SKILL.md"), `# ${name}\n`);
}

test("creates relative links for skill directories", async () => {
  await addSkill("alpha");
  await addSkill("beta");
  await mkdir(join(source, "not-a-skill"), { recursive: true });

  const result = await linkSkills(source, target);

  expect(result).toEqual({
    linked: ["alpha", "beta"],
    unchanged: [],
    removed: [],
    conflicts: [],
  });
  expect(await readlink(join(target, "alpha"))).toBe(
    "../../toolkit/skills/alpha",
  );
});

test("is idempotent for links that already point to the skill", async () => {
  await addSkill("alpha");
  await linkSkills(source, target);

  expect(await linkSkills(source, target)).toEqual({
    linked: [],
    unchanged: ["alpha"],
    removed: [],
    conflicts: [],
  });
});

test("removes stale toolkit links but preserves unrelated entries", async () => {
  await addSkill("current");
  await mkdir(target, { recursive: true });
  await symlink(resolve(source, "removed"), join(target, "removed"), "dir");
  await symlink(
    resolve(root, "other", "skill"),
    join(target, "external"),
    "dir",
  );
  await mkdir(join(target, "local"));

  const result = await linkSkills(source, target);

  expect(result.removed).toEqual(["removed"]);
  expect(result.linked).toEqual(["current"]);
  expect(await readlink(join(target, "external"))).toBe(
    resolve(root, "other", "skill"),
  );
  expect(await readdir(join(target, "local"))).toEqual([]);
});

test("leaves conflicting files and links untouched", async () => {
  await addSkill("alpha");
  await addSkill("beta");
  await mkdir(target, { recursive: true });
  await mkdir(join(target, "alpha"));
  await symlink(resolve(source, "beta"), join(target, "beta"), "dir");

  const result = await linkSkills(source, target);

  expect(result).toEqual({
    linked: [],
    unchanged: ["beta"],
    removed: [],
    conflicts: ["alpha"],
  });
});
