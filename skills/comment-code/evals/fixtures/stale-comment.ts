// Returns the price in dollars, rounded down to a whole dollar.
export function toDisplayPrice(cents: number): string {
  return (cents / 100).toFixed(2);
}
