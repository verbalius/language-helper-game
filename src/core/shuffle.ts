/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(list: readonly T[], random: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

const places = new Map<string, number>()
/** The answers in a new order in which the right one is never where it was the last time this question came up. */
export function reshuffle(question: string, answers: readonly string[], right: string, random: () => number = Math.random): string[] {
  let order = shuffle(answers, random)
  if (answers.length > 1) while (order.indexOf(right) === places.get(question)) order = shuffle(answers, random)
  places.set(question, order.indexOf(right))
  return order
}
