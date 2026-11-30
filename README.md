Reproduction for https://github.com/vitest-dev/vitest/issues/12143

# vitest-non-ascii-name-repro

Minimal reproduction for Vitest browser mode: failure screenshots and traces
of tests with non-ASCII names get the same file name.

Versions: vitest 5.1.2, @vitest/browser-playwright 5.1.2, Chromium

## Run

```bash
npm install
npx playwright install chromium
npm test            # failure screenshots
npm run test:trace  # traces
```

## Expected

Each failing test has its own failure screenshot and trace.

## Actual

`src/korean.test.ts` has two failing tests, `버튼 색상` and `입력 검증`.
Both report the same path, and only one file is written:

```
.vitest/attachments/failure-screenshots/korean.test.ts/chromium------.png
src/__traces__/korean.test.ts/chromium-------0-0.trace.zip
```

The screenshot shows the second test.

`src/ascii.test.ts` has the same tests with English names and gets separate
files: `chromium-button-color.png` and `chromium-input-check.png`.
