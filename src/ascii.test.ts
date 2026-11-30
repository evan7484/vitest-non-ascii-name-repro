import { expect, test } from 'vitest'

test('button color', () => {
  document.body.innerHTML = '<h1>first test</h1>'
  expect(1).toBe(2)
})

test('input check', () => {
  document.body.innerHTML = '<h1>second test</h1>'
  expect(1).toBe(2)
})
