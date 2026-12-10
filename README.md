# Mobile Foundation

Reusable **Expo SDK 58 + TypeScript + Expo Router** boilerplate for Saad’s mobile apps.

Personal GitHub: [saadamir1/mobile-foundation](https://github.com/saadamir1/mobile-foundation)

## Why this exists

Start every new mobile product from this template instead of blank Expo:

- File-based routes + native tabs
- Theme preference (system / light / dark)
- Zustand settings + AsyncStorage
- i18n dictionary hook (`t()`)
- `Screen` / `Card` / `Button` / `ErrorBoundary`
- Device capability helpers (for optional on-device AI later)
- `src/features/` for product modules

Deep guide: [`docs/FOUNDATION.md`](docs/FOUNDATION.md)

## Quick start

```bash
cd D:\MYAPPS\mobile-foundation   # or your clone path
npm install
npx expo start
```

Scan the QR with **Expo Go** on your phone. No USB required for day-1.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Expo dev server |
| `npm run android` | Android |
| `npm run web` | Web |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Expo lint |

## Fork next app

1. Use this repo as a template / copy.
2. Rename `name` / `slug` / `scheme` in `app.json`.
3. Add a feature under `src/features/<product>/`.
4. Keep foundation folders unless you intentionally replace them.

## Product roadmap (not in this commit)

1. Offline survival docs + search  
2. Optional on-device AI (search-only default on weak phones)
