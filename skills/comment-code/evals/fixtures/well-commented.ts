export function nextRetryDelayMs(attempt: number): number {
  // Capped exponential backoff: the upstream rate limiter bans clients that
  // retry faster than 30 seconds apart after repeated failures.
  return Math.min(1000 * 2 ** attempt, 30_000);
}
