export function toVendorPosition(
  baseIndex: number,
  retryCount: number,
): number {
  retryCount++; // Increment retryCount
  const offset = 1; // Set offset to 1
  const finalIndex = baseIndex + offset;

  return finalIndex + retryCount;
}
