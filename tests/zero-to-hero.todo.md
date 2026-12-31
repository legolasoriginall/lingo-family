# Zero-to-hero testing notes

## Playwright tests (18) are written but cannot run here

- Files: `tests/zero-to-hero-flows.spec.ts`, `tests/zero-to-hero.spec.ts`
- Command used to list them: `npx playwright test --list` (runs fine; just lists)
- Command that cannot run here: `npm run test:e2e` (or `playwright test`)

## What fails here
- Chromium headless shell fails to launch:
  - `error while loading shared libraries: libglib-2.0.so.0`
  - full missing set includes libglib, libgobject, libnspr, libnss, libatk, libatk-bridge, libdbus-1, libX11, libgbm, libxcb, libasound, and others
- `npx playwright install --with-deps chromium` fails because it tries `sudo`, which is blocked (`no new privileges`)
- `find / -name libglib-2.0.so*` turns up nothing on this machine
- There is no browser system library path available without root/apt access

## What would be needed to run them locally here
- Install Chromium browser system deps (or at least glib/libgobject/libnss/libnspr/atk/atk-bridge/libxcb/libgbm/libX11/libasound/atspi)
- OR run Playwright against an already-installed Chromium in `PATH` that has those libs
- OR run these tests in CI where Playwright browsers + system deps are installed

## What I verified instead
- `npx tsc --noEmit` passes
- `npm run build` passes
- `test-tutor-guide.ts` passes (now includes a case for record-based weak mode)
- Other `node:test` scripts pass
- `playwright test --list` shows 18 tests with no parse errors

## Current test behavior was not seen here
- I did not open the dev server in a browser for these flows in this session.
- I did not run Playwright against the running `next dev` server here.
- This means the new tutorial/progress reply behavior and quiz-ui changes are not manually visually verified here, only typechecked and unit tested.

## Suggested next step if you want E2E green here
- Run `npm run test:e2e` in CI or on a machine with Playwright system deps.
- If a locator fails there, paste the relevant `error-context.md` from `test-results/` and I can fix the selector or timing.

