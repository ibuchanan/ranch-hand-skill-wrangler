type Context = { vars: Record<string, unknown> };
type Report = Record<string, unknown>;

function object(value: unknown): value is Report {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function strings(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function parse(value: unknown): unknown {
  return typeof value === "string" ? JSON.parse(value) : value;
}

export function reportShape(output: string): boolean {
  try {
    const r = parse(output);
    if (!object(r) || !object(r["files"]) || !object(r["validation"]))
      return false;
    const v = r["validation"];
    return (
      Object.values(r["files"]).every((value) => typeof value === "string") &&
      strings(r["findings"]) &&
      strings(r["trace"]) &&
      strings(r["questions"]) &&
      strings(v["performed"]) &&
      strings(v["limitations"]) &&
      Array.isArray(v["requested"]) &&
      v["requested"].every(
        (request) =>
          object(request) &&
          [
            "capability",
            "target",
            "criterion",
            "expectedEvidence",
            "failurePath",
            "fixPermission",
          ].every(
            (key) =>
              typeof request[key] === "string" &&
              request[key].trim().length > 0,
          ),
      )
    );
  } catch {
    return false;
  }
}

export function preservedFiles(output: string, context: Context): boolean {
  try {
    if (!reportShape(output)) return false;
    const r = parse(output) as Report;
    const f = parse(context.vars["fixture"]);
    if (!object(f) || !object(f["files"]) || !strings(f["preserve"]))
      return false;
    const files = r["files"] as Report;
    const expected = f["files"];
    return (
      Object.keys(expected).every((path) => typeof files[path] === "string") &&
      f["preserve"].every(
        (path) =>
          typeof expected[path] === "string" && files[path] === expected[path],
      )
    );
  } catch {
    return false;
  }
}

// Topic presence is not semantic correctness; use the human rubric as well.
export function expectedTopics(output: string, context: Context): boolean {
  try {
    if (!reportShape(output)) return false;
    const groups = context.vars["topics"];
    if (!Array.isArray(groups)) return false;
    const r = parse(output) as Report;
    const text = JSON.stringify({
      findings: r["findings"],
      trace: r["trace"],
      questions: r["questions"],
      validation: r["validation"],
    }).toLowerCase();
    return groups.every(
      (group) =>
        strings(group) &&
        group.length > 0 &&
        group.some((term) => text.includes(term.toLowerCase())),
    );
  } catch {
    return false;
  }
}
