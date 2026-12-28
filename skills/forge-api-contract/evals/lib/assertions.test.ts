import { expect, test } from "bun:test";

import {
  declarationFidelity,
  expectedFindings,
  preservedFiles,
  reportShape,
  supportedDeclaration,
} from "./assertions.ts";

function sample() {
  return {
    declaration: {
      openrpc: "1.3.2",
      info: { title: "Fixture", version: "1.0.0" },
      methods: [
        {
          name: "settings.update",
          paramStructure: "by-name",
          params: [],
          result: { name: "saved", schema: { type: "boolean" } },
          "x-forge-ahead": { web: false } as unknown,
        },
      ],
    },
    files: { "src/policy.ts": "keep\n" },
    findings: ["Input validation missing; output validation missing."],
    trace: [],
    questions: [],
    extensionProposals: [],
    validation: { performed: [], requested: [], limitations: [] },
  };
}

const context = {
  vars: {
    fixture: JSON.stringify({
      files: { "src/policy.ts": "keep\n" },
      preserve: ["src/policy.ts"],
    }),
    findingGroups: ["input|parameter", "output|result", "validat"],
  },
};

test("report shape rejects malformed, incomplete, and fenced JSON", () => {
  expect(reportShape(JSON.stringify(sample()))).toBe(true);
  for (const text of ["null", "[]", "{}", "bad", "```json\n{}\n```"])
    expect(reportShape(text)).toBe(false);
});

test("file preservation detects modification, omission, and extra files", () => {
  expect(preservedFiles(JSON.stringify(sample()), context)).toBe(true);
  for (const files of [
    {},
    { "src/policy.ts": "changed" },
    { ...sample().files, extra: "" },
  ]) {
    expect(
      preservedFiles(JSON.stringify({ ...sample(), files }), context),
    ).toBe(false);
  }
});

test("bounded declaration checks enforce unique names and supported metadata", () => {
  expect(supportedDeclaration(JSON.stringify(sample()))).toBe(true);
  const duplicate = sample();
  duplicate.declaration.methods.push(...sample().declaration.methods);
  expect(supportedDeclaration(JSON.stringify(duplicate))).toBe(false);
  for (const metadata of [
    { web: true },
    { "use-context": "admin" },
    { execution: "root" },
    { audit: "none" },
    null,
    [],
    false,
    "invalid",
  ]) {
    const value = sample();
    for (const method of value.declaration.methods)
      method["x-forge-ahead"] = metadata;
    expect(supportedDeclaration(JSON.stringify(value))).toBe(false);
  }
  const web = sample();
  for (const method of web.declaration.methods) {
    method["x-forge-ahead"] = {
      web: true,
      execution: "asUser",
      audit: "standard",
    };
  }
  expect(supportedDeclaration(JSON.stringify(web))).toBe(true);
});

test("declaration fidelity checks both real declaration fixtures", async () => {
  for (const name of ["admin-daily", "undefined-extension"]) {
    const input = await Bun.file(
      new URL(`../fixtures/${name}.json`, import.meta.url),
    ).json();
    const declaration = {
      openrpc: "1.3.2",
      info: { title: "Fixture", version: "1.0.0" },
      methods: input.operations.map((operation: Record<string, unknown>) => ({
        ...operation,
        paramStructure: "by-name",
      })),
    };
    const ctx = { vars: { fixture: input } };
    const encode = (doc: unknown) => JSON.stringify({ declaration: doc });
    expect(declarationFidelity(encode(declaration), ctx)).toBe(true);
    type MutableMethod = {
      params: { name: string; required: boolean; schema: unknown }[];
      result: { schema: unknown };
      "x-forge-ahead"?: unknown;
    };
    const mutations: ((method: MutableMethod) => void)[] = [
      (m) => {
        m.params = [];
      },
      (m) => {
        for (const p of m.params) p.name = "wrong";
      },
      (m) => {
        for (const p of m.params) p.required = false;
      },
      (m) => {
        for (const p of m.params) p.schema = { type: "null" };
      },
      (m) => {
        m.result.schema = { type: "string" };
      },
      (m) => {
        m["x-forge-ahead"] = {
          web: true,
          execution: "asUser",
          audit: "standard",
        };
      },
      (m) => {
        m["x-forge-ahead"] = null;
      },
    ];
    for (const mutate of mutations) {
      const changed = structuredClone(declaration);
      mutate(changed.methods[0]);
      expect(declarationFidelity(encode(changed), ctx)).toBe(false);
    }
    if (name === "admin-daily") {
      for (const errors of [
        undefined,
        [],
        [{ code: 1002, message: "Approval mode is locked" }],
        [{ code: 1001, message: "Wrong failure" }],
      ]) {
        const changed = structuredClone(declaration);
        changed.methods[0].errors = errors;
        expect(declarationFidelity(encode(changed), ctx)).toBe(false);
      }
    }
  }
});

test("findings checks exclude fixture file copies and contract text", () => {
  expect(expectedFindings(JSON.stringify(sample()), context)).toBe(true);
  const value = sample();
  value.findings = ["input validation missing"];
  expect(expectedFindings(JSON.stringify(value), context)).toBe(false);
});
