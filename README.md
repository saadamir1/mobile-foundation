# Mobile Foundation

Reusable **Expo SDK 58 + TypeScript + Expo Router** boilerplate.

GitHub: [saadamir1/mobile-foundation](https://github.com/saadamir1/mobile-foundation)

## Keep this repo separate

This is the **clean template**. Product apps (survival kit, etc.) should be **new repos** forked/copied from here — not features dumped into this tree.

## What’s inside

- Theme system (system / light / dark) + craft UI primitives
- Zustand settings + AsyncStorage
- TanStack Query (AppState + network aware)
- Optional auth stub (`SecureStore` + `AuthGate`, off by default)
- HTTP helper, offline banner, haptics, device tier
- `app.config.ts` + `eas.json` + CI
- i18n dictionary (`t()`)

Guide: [`docs/FOUNDATION.md`](docs/FOUNDATION.md)

## Quick start

```bash
npm install
npx expo start
```

Expo Go on phone — no USB needed for day-1.

## New product app

1. Fork or “Use this template” on GitHub.
2. Rename identity in `app.config.ts` / `app.json`.
3. Add `src/features/<your-product>/`.
4. Leave auth off unless that product needs accounts.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Expo dev server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Expo lint |

## Auth

**Stub only** — not a locked vendor. Offline apps ignore it. Cloud apps wire Supabase/Firebase/Nest in the product fork.
