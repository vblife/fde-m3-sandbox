export function clampQuantity(n) {
  return Math.min(10, Math.max(1, Math.trunc(n)));
}
