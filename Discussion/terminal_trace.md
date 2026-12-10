# Terminal trace — Mobile Foundation

Newest on top.

## 2026-12-11 — Essentials upgrade packages

```powershell
cd D:\MYAPPS\mobile-foundation
$env:npm_config_cache = "D:\MYAPPS\.npm-cache"
npm install @tanstack/react-query expo-secure-store expo-haptics expo-network
npm run typecheck
```

## 2026-12-11 — Scaffold + foundation

```powershell
cd D:\MYAPPS
$env:npm_config_cache = "D:\MYAPPS\.npm-cache"
npx create-expo-app@latest mobile-foundation --template default --yes
cd mobile-foundation
npm install
npm install @react-native-async-storage/async-storage zustand
```

Run later:

```powershell
cd D:\MYAPPS\mobile-foundation
npx expo start
```
