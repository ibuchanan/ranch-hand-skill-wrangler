/**
 * Helpers for comment-code evals. Promptfoo loads `codeUnchanged` and
 * `fileUnchanged` as `javascript` assertions.
 */

type Context = { vars?: { code?: unknown } };
type GradingResult = { pass: boolean; score: number; reason: string };

/** Returns the first fenced code block in `output`, or the whole text. */
export function extractCode(output: string): string {
  const match = output.match(/```[^\n]*\n([\s\S]*?)```/);
  return match?.[1] ?? output;
}

/** Removes `//` and block comments while leaving string literals intact. */
export function stripComments(source: string): string {
  let out = "";
  let i = 0;
  while (i < source.length) {
    const ch = source[i] as string;
    const next = source[i + 1];
    if (ch === "'" || ch === '"' || ch === "`") {
      const start = i++;
      while (i < source.length && source[i] !== ch) {
        i += source[i] === "\\" ? 2 : 1;
      }
      i++;
      out += source.slice(start, i);
    } else if (ch === "/" && next === "/") {
      while (i < source.length && source[i] !== "\n") i++;
    } else if (ch === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 2;
    } else {
      out += ch;
      i++;
    }
  }
  return out;
}

/** Collapses whitespace so formatting-only differences do not matter. */
export function normalize(source: string): string {
  return source.replace(/\s+/g, " ").trim();
}

function grade(pass: boolean, reason: string): GradingResult {
  return { pass, score: pass ? 1 : 0, reason };
}

/** Passes when the output's code equals the fixture's code, ignoring comments. */
export function codeUnchanged(output: string, context: Context): GradingResult {
  const original = normalize(stripComments(String(context.vars?.code ?? "")));
  const revised = normalize(stripComments(extractCode(output)));
  return grade(
    original === revised,
    original === revised
      ? "Executable code unchanged."
      : "Executable code differs from the fixture.",
  );
}

/** Passes when the output's file is identical to the fixture, comments included. */
export function fileUnchanged(output: string, context: Context): GradingResult {
  const original = normalize(String(context.vars?.code ?? ""));
  const revised = normalize(extractCode(output));
  return grade(
    original === revised,
    original === revised ? "File unchanged." : "File was modified.",
  );
}
