import { expect, test } from 'vitest'

// Two different tests whose names have the same number of characters.
test('버튼 색상', () => {
  document.body.innerHTML = '<h1>first test</h1>'
  expect(1).toBe(2)
})

test('입력 검증', () => {
  document.body.innerHTML = '<h1>second test</h1>'
  expect(1).toBe(2)
})
