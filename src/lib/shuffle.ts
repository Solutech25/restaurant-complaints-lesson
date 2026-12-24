export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Shuffles until the order is different from the original. */
export function scramble<T>(items: readonly T[]): T[] {
  if (new Set(items).size < 2) return [...items];
  let result = shuffle(items);
  while (result.every((item, i) => item === items[i])) result = shuffle(items);
  return result;
}
