export function trackSecretTap(
  previousTaps: number[],
  now: number,
  windowMs = 3000,
  requiredTaps = 5
): { nextTaps: number[]; triggered: boolean } {
  const recent = previousTaps.filter((timestamp) => now - timestamp <= windowMs);
  const nextTaps = [...recent, now];
  if (nextTaps.length >= requiredTaps) {
    return { nextTaps: [], triggered: true };
  }
  return { nextTaps, triggered: false };
}
