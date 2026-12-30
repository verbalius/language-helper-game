import { expect, test } from 'vitest'
import { reshuffle } from '../src/core/shuffle.ts'

test('every replay shows all answers, with the right one in another place', () => {
  const answers = ['right', 'wrong 1', 'wrong 2']
  let before = -1
  for (let i = 0; i < 200; i++) {
    const order = reshuffle('a question', answers, 'right')
    expect([...order].sort()).toEqual([...answers].sort())
    expect(order.indexOf('right')).not.toBe(before)
    before = order.indexOf('right')
  }
})
test('a single answer does not hang', () => expect(reshuffle('one', ['a'], 'a')).toEqual(['a']))
