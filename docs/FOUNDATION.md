# Mobile Foundation — template guide

Reusable Expo (SDK 58) + TypeScript + Expo Router starter for Saad’s future apps.

## Stack

| Piece | Choice |
|-------|--------|
| Runtime | Expo managed workflow |
| Nav | Expo Router (file routes) + native tabs |
| Language | TypeScript strict |
| State | Zustand + AsyncStorage persist |
| i18n | Lightweight `t()` dictionary (EN ready; add AR/UR same shape) |
| Theme | System / light / dark preference |
| Offline hooks | `src/lib/storage.ts`, `src/lib/device.ts` (capability tier) |
| Errors | Root `ErrorBoundary` |

## Layout

```text
src/
  app/                 # routes only (index, settings, _layout)
  components/
    foundation/        # Screen, Card, Button, ErrorBoundary
    …                  # Expo template UI primitives
  constants/           # theme tokens
  features/            # product modules (add survival/, etc.)
  hooks/
  i18n/
  lib/                 # env, logger, storage, device
  providers/           # AppProviders
  store/               # zustand stores
assets/
docs/
Discussion/
```

## Fork a new app

1. Copy this repo (or use GitHub template).
2. Rename in `app.json` (`name`, `slug`, `scheme`) and `package.json`.
3. Clear `src/features/` and add your first feature folder.
4. Keep `lib/`, `providers/`, `components/foundation/`, `i18n/` unless you have a reason not to.
5. `npm install` → `npx expo start` → Expo Go.

## Adaptive AI (product forks)

- `deviceSummary()` / `canRunOnDeviceModel()` — gate heavy on-device models.
- Prefer **search-only** default; optional AI behind a Settings toggle.
- Do not ship secrets in the client; use `EXPO_PUBLIC_*` only for public config.

## Scripts

```bash
npm start          # Expo dev server
npm run android    # open Android
npm run web        # web
npm run typecheck  # tsc --noEmit
npm run lint       # expo lint
```
