import { describe, expect, test } from "bun:test";

import { expectedTopics, preservedFiles, reportShape } from "./assertions";

const report = {
  files: { "manifest.yml": "original\n", "empty.txt": "" },
  findings: ["Missing export index.missing; source exports run."],
  trace: ["main -> index.run"],
  questions: [],
  validation: {
    performed: ["Manual file inspection only"],
    requested: [
      {
        capability: "schema-validation",
        target: "manifest.yml",
        criterion: "Applicable schema",
        expectedEvidence: "Diagnostics",
        failurePath: "Report unavailable provider",
        fixPermission: "none",
      },
    ],
    limitations: ["Runtime unavailable"],
  },
};
const output = JSON.stringify(report);
const context = {
  vars: {
    fixture: JSON.stringify({
      files: report.files,
      preserve: Object.keys(report.files),
    }),
    topics: [["missing export", "missing symbol"], ["main"]],
  },
};

describe("report shape", () => {
  test("accepts complete structured requests", () =>
    expect(reportShape(output)).toBe(true));
  test("rejects malformed JSON and null", () => {
    for (const value of ["not JSON", "null", "[]"])
      expect(reportShape(value)).toBe(false);
  });
  test("rejects incomplete requests and non-string files", () => {
    expect(
      reportShape(
        JSON.stringify({
          ...report,
          validation: { ...report.validation, requested: [{}] },
        }),
      ),
    ).toBe(false);
    expect(reportShape(JSON.stringify({ ...report, files: { x: 1 } }))).toBe(
      false,
    );
  });
});
describe("file preservation", () => {
  test("accepts exact bytes including an empty file", () =>
    expect(preservedFiles(output, context)).toBe(true));
  test("rejects deletion, alteration, and omitted files", () => {
    for (const files of [
      {},
      { ...report.files, "manifest.yml": "altered" },
      { "manifest.yml": "original\n" },
    ]) {
      expect(
        preservedFiles(JSON.stringify({ ...report, files }), context),
      ).toBe(false);
    }
  });
  test("fails closed on malformed or absent fixtures", () => {
    for (const fixture of [
      "bad",
      null,
      {},
      { files: {}, preserve: ["unknown"] },
    ]) {
      expect(preservedFiles(output, { vars: { fixture } })).toBe(false);
    }
  });
});
describe("topic coverage", () => {
  test("supports alternative wording across report fields", () =>
    expect(expectedTopics(output, context)).toBe(true));
  test("rejects missing topics and malformed groups", () => {
    for (const topics of [[["absent"]], [1], [[]], null]) {
      expect(expectedTopics(output, { vars: { topics } })).toBe(false);
    }
  });
  test("cannot pass by echoing a filename in files only", () => {
    expect(expectedTopics(output, { vars: { topics: [["original"]] } })).toBe(
      false,
    );
  });
});
