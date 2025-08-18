/**
 * Short cut for the oparation A minus B, with A and B are arrays of type T
 */
//

export function except<T>(A: T[], B: T[]): T[] {
  const setB = new Set(B);
  return A.filter(item => !setB.has(item));
}
