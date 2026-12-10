# Mobile Foundation — template guide

Reusable Expo (SDK 58) + TypeScript + Expo Router starter.

Keep this repo **clean and product-agnostic**. New apps = **new repos** forked/copied from here (do not dump survival / chat features into this foundation).

## Fork vs clone (plain words)

| Action | Meaning |
|--------|---------|
| **Clone** | Download your copy of this repo to work on the foundation itself. |
| **Fork** (GitHub) | Create **your own GitHub repo** that starts as a copy of this one. You push product changes there; this foundation stays clean. |
| **Template** | Same idea — “Use this template” on GitHub creates a new repo without the fork network link. Either works. |

You then `npm install`, rename the app, and build on top. That is the normal path.

## Stack

| Piece | Choice |
|-------|--------|
| Runtime | Expo managed workflow |
| Nav | Expo Router + native tabs |
| Language | TypeScript |
| Client state | Zustand + AsyncStorage |
| Server state | TanStack Query (focus + online wired) |
| Secrets session | `expo-secure-store` (auth stub) |
| HTTP | `src/lib/http.ts` with timeout |
| Network | Offline banner + Query onlineManager |
| Haptics | Light tap on primary buttons |
| i18n | `t()` dictionary (EN; add AR/UR same shape) |
| Theme | System / light / dark |
| Errors | Root `ErrorBoundary` |
| Builds | `eas.json` + `app.config.ts` |
| CI | GitHub Actions typecheck + lint |

## Essentials included (common apps)

- Typed routes + splash + safe area
- Design tokens (colour, space, radius, elevation)
- Screen / Card / Button / EmptyState / OfflineBanner
- Env helper (`EXPO_PUBLIC_*` only)
- Logger, storage keys, device capability tier
- Optional auth session + AuthGate (off by default)
- EAS profiles (dev / preview APK / production)
- CI gate

## Intentionally NOT included (rare / product-specific)

- Full vendor auth E2E (OAuth, email magic links)
- Push notifications + FCM/APNs setup
- Analytics / crash vendor SDKs
- IAP / subscriptions
- Maps, camera, BLE, background location
- Offline mutation replay queues
- FlashList / complex list kits
- Onboarding wizard / deep-link auth routes

Add those in the **product** repo when that product needs them.

## Auth recommendation

**Do not** force a full auth system in the foundation.

- Ship a **pluggable stub** (done).
- Survival / offline docs: leave `requireAuth=false`.
- Social / cloud products: set `requireAuth=true` and wire one vendor in that fork.

## Layout

```text
src/
  app/                 # routes only
  components/foundation/
  constants/           # theme tokens
  features/auth/       # optional session stub
  hooks/
  i18n/
  lib/                 # env, http, storage, device, query, network, haptics
  providers/
  store/
docs/
Discussion/
```

## New app from this foundation

1. GitHub → **Fork** or **Use this template** → new empty product repo.
2. Rename `name` / `slug` / `scheme` / bundle ids (`app.config.ts` + env).
3. Clear product thoughts out of Home copy; add `src/features/<product>/`.
4. Keep `lib/`, `providers/`, `components/foundation/`, `i18n/`.
5. `npm install` → `npx expo start` → Expo Go.
6. When ready for store builds: `eas init` then `eas build -p android --profile preview`.

## Adaptive AI (product forks)

- `deviceSummary()` / `canRunOnDeviceModel()` gate heavy models.
- Prefer search-only default; AI behind a Settings toggle.
- Never ship API secrets in the client.

## Scripts

```bash
npm start
npm run android
npm run web
npm run typecheck
npm run lint
```
