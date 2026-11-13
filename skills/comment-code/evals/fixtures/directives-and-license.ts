// Copyright (c) 2024 Example Corp. Licensed under the Apache License, Version 2.0.

/* eslint-disable no-console */
export function logLegacy(payload: unknown): void {
  // @ts-expect-error legacy payload has no typed shape
  console.log(payload.message);
}
