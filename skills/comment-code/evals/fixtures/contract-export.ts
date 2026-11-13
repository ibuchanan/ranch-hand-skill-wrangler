export class InsufficientStockError extends Error {}

export function reserveStock(
  inventory: Map<string, number>,
  sku: string,
  quantity: number,
): number {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new RangeError("quantity must be a positive integer");
  }
  const available = inventory.get(sku) ?? 0;
  if (available < quantity) {
    throw new InsufficientStockError(`only ${available} of ${sku} left`);
  }
  inventory.set(sku, available - quantity);
  return available - quantity;
}
