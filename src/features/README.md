# Features

Put product modules here — one folder per feature.

```text
src/features/
  survival/          # example future product
    components/
    hooks/
    services/
    screens/         # optional — or keep routes thin in src/app
  another-app-slice/
```

**Rule:** `src/app` = routes only. Business logic lives in `src/features/*` and `src/lib/*`.
