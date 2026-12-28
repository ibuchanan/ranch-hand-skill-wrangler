import { describe, expect, test } from "bun:test";

import {
  codeUnchanged,
  extractCode,
  fileUnchanged,
  stripComments,
} from "./strip-comments.ts";

describe("stripComments", () => {
  test("removes line and block comments", () => {
    expect(stripComments("a(); // note\n/* b */ c();")).toBe("a(); \n c();");
  });

  test("keeps comment markers inside strings", () => {
    const src = 'const u = "http://x"; // trailing';
    expect(stripComments(src)).toBe('const u = "http://x"; ');
  });
});

describe("extractCode", () => {
  test("returns the first fenced block", () => {
    expect(extractCode("hi\n```ts\nlet a;\n```\nnote")).toBe("let a;\n");
  });

  test("falls back to the whole text", () => {
    expect(extractCode("let a;")).toBe("let a;");
  });
});

describe("assertions", () => {
  const code = "// old\nexport const a = 1;\n";
  const context = { vars: { code } };

  test("codeUnchanged ignores comment edits", () => {
    const out = "```ts\n// better\nexport const a = 1;\n```";
    expect(codeUnchanged(out, context).pass).toBe(true);
  });

  test("codeUnchanged fails on executable edits", () => {
    const out = "```ts\nexport const a = 2;\n```";
    expect(codeUnchanged(out, context).pass).toBe(false);
  });

  test("fileUnchanged fails on comment edits", () => {
    const out = "```ts\n// better\nexport const a = 1;\n```";
    expect(fileUnchanged(out, context).pass).toBe(false);
    expect(fileUnchanged(`\`\`\`ts\n${code}\`\`\``, context).pass).toBe(true);
  });
});
