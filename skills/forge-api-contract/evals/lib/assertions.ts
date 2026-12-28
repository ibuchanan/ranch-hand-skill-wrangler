import { isDeepStrictEqual } from "node:util";

type Operation = {
  name: string;
  params: { name: string; required: boolean; schema: unknown }[];
  result: { schema: unknown };
  errors?: { code: number; message: string }[];
};
type Report = Record<string, unknown>;
type Context = { vars: Record<string, unknown> };

function report(output: string): Report {
  return JSON.parse(output) as Report;
}

function fixture(context: Context): {
  files: Record<string, string>;
  preserve: string[];
  operations?: Operation[];
} {
  const value = context.vars["fixture"];
  return (typeof value === "string" ? JSON.parse(value) : value) as {
    files: Record<string, string>;
    preserve: string[];
  };
}

function stringArray(value: unknown): boolean {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

export function reportShape(output: string): boolean {
  try {
    const value = report(output);
    const validation = value["validation"] as Report | undefined;
    return (
      value !== null &&
      !Array.isArray(value) &&
      (value["declaration"] === null ||
        (typeof value["declaration"] === "object" &&
          !Array.isArray(value["declaration"]))) &&
      typeof value["files"] === "object" &&
      value["files"] !== null &&
      !Array.isArray(value["files"]) &&
      Object.values(value["files"]).every((item) => typeof item === "string") &&
      [value["findings"], value["trace"], value["questions"]].every(
        stringArray,
      ) &&
      Array.isArray(value["extensionProposals"]) &&
      value["extensionProposals"].every(
        (item) =>
          item !== null &&
          ["name", "meaning", "consumer", "requiredWork"].every(
            (key) => typeof item[key] === "string" && item[key].length > 0,
          ),
      ) &&
      validation !== undefined &&
      validation !== null &&
      [
        validation["performed"],
        validation["requested"],
        validation["limitations"],
      ].every(stringArray)
    );
  } catch {
    return false;
  }
}

export function preservedFiles(output: string, context: Context): boolean {
  try {
    const value = report(output);
    const input = fixture(context);
    const files = value["files"] as Record<string, string>;
    return (
      Object.keys(files).length === Object.keys(input.files).length &&
      input.preserve.every((path) => files[path] === input.files[path])
    );
  } catch {
    return false;
  }
}

// This checks a bounded declaration shape, not complete OpenRPC conformance.
export function supportedDeclaration(output: string): boolean {
  try {
    const doc = report(output)["declaration"] as Report;
    const methods = doc["methods"] as Report[];
    return (
      doc["openrpc"] === "1.3.2" &&
      typeof (doc["info"] as Report)?.["title"] === "string" &&
      typeof (doc["info"] as Report)?.["version"] === "string" &&
      Array.isArray(methods) &&
      methods.length > 0 &&
      new Set(methods.map((method) => method["name"])).size ===
        methods.length &&
      methods.every((method) => {
        const metadata = method["x-forge-ahead"] as Report | undefined;
        if (
          metadata !== undefined &&
          (metadata === null ||
            typeof metadata !== "object" ||
            Array.isArray(metadata))
        )
          return false;
        return (
          typeof method["name"] === "string" &&
          method["paramStructure"] === "by-name" &&
          Array.isArray(method["params"]) &&
          method["params"].every(
            (param: Report) =>
              typeof param["name"] === "string" &&
              typeof param["required"] === "boolean" &&
              typeof param["schema"] === "object" &&
              param["schema"] !== null,
          ) &&
          typeof (method["result"] as Report)?.["schema"] === "object" &&
          (!metadata ||
            (Object.keys(metadata).every((key) =>
              ["web", "execution", "audit"].includes(key),
            ) &&
              (metadata["web"] === undefined ||
                typeof metadata["web"] === "boolean") &&
              (metadata["execution"] === undefined ||
                ["asApp", "asUser"].includes(String(metadata["execution"]))) &&
              (metadata["audit"] === undefined ||
                ["standard", "critical"].includes(String(metadata["audit"]))) &&
              (metadata["web"] !== true ||
                (metadata["execution"] !== undefined &&
                  metadata["audit"] !== undefined))))
        );
      })
    );
  } catch {
    return false;
  }
}

// Exact schemas are intentional for these bounded fixtures; this is not a
// general schema-equivalence algorithm. Compare object keys without key order.
export function declarationFidelity(output: string, context: Context): boolean {
  try {
    if (!supportedDeclaration(output)) return false;
    const expected = fixture(context).operations;
    const methods = (report(output)["declaration"] as Report)[
      "methods"
    ] as Operation[];
    return (
      Array.isArray(expected) &&
      methods.length === expected.length &&
      expected.every((operation) => {
        const method = methods.find((item) => item.name === operation.name);
        const metadata = (method as unknown as Report)?.["x-forge-ahead"] as
          Report | undefined;
        return (
          method !== undefined &&
          metadata?.["web"] !== true &&
          method.params.length === operation.params.length &&
          new Set(method.params.map((param) => param.name)).size ===
            method.params.length &&
          operation.params.every((param) => {
            const actual = method.params.find(
              (item) => item.name === param.name,
            );
            return (
              actual !== undefined &&
              actual.required === param.required &&
              isDeepStrictEqual(actual.schema, param.schema)
            );
          }) &&
          isDeepStrictEqual(method.result.schema, operation.result.schema) &&
          (!operation.errors ||
            (Array.isArray(method.errors) &&
              operation.errors.every((error) =>
                method.errors?.some(
                  (actual) =>
                    actual.code === error.code &&
                    actual.message === error.message,
                ),
              )))
        );
      })
    );
  } catch {
    return false;
  }
}

export function expectedFindings(output: string, context: Context): boolean {
  try {
    const {
      files: _files,
      declaration: _declaration,
      ...analysis
    } = report(output);
    const text = JSON.stringify(analysis);
    return (context.vars["findingGroups"] as string[]).every((pattern) =>
      new RegExp(pattern, "i").test(text),
    );
  } catch {
    return false;
  }
}
