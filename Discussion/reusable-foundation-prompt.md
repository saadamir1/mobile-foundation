# Reusable prompt — industry foundation templates

Paste as-is. Add 2–4 lines at the end for *this* run (type, stack preference, GitHub if any). The agent should think and search — not only obey a checklist.

---

## Prompt

```text
Build a reusable INDUSTRY FOUNDATION TEMPLATE — not a product app.

## Intent
A clean, forkable starter I will reuse for many future apps of one family (mobile, web, AI shell, API, etc.). This repo stays product-agnostic. The first real product is always a separate repo (GitHub fork or “Use this template”), not features dumped into the foundation.

## How to work
- Treat the rules below as the main bar, not a rigid script. If industry practice or the stack suggests a better common pattern, use judgment — say briefly what you changed and why.
- Before coding, search current best practices for this foundation type. Prefer widely used essentials; skip rare/niche add-ons that most forks will never need.
- Prefer one solid, professional shell over a kitchen-sink mega-boilerplate.
- Be accurate. Don’t invent “must-have” features.

## Core rules
1. Template-only — no domain/product screens or business logic (survival, chat product, OMS, etc.).
2. Fork story documented in plain words: clone/fork/template → rename identity → add `features/<product>/`.
3. Common essentials for this stack: project layout, typed config, theme tokens, shared UI primitives, client state, server-state/data fetching where relevant, HTTP (or equivalent) with timeouts/errors, env without secrets, logging hook, i18n dictionary (EN + same shape for more locales), ErrorBoundary/global failure + retry, light network/offline awareness if the platform cares, build profile + CI (typecheck/lint).
4. Auth is optional: secure session stub + gate flag OFF by default. Document how a product wires a real vendor later. Do not force full OAuth/email E2E in the foundation.
5. UI: sleek, modern, high craft, detail-oriented. Tokens for color/space/radius/elevation; system/light/dark when the platform supports it. Shared Layout/Screen, Card, Button, Empty, Error states. Avoid generic AI-slop aesthetics unless a brand asks for them.
6. Folders stay obvious: routes, foundation components, lib, features (empty of product logic except optional auth), providers, state, i18n, docs, Discussion (Milestones + terminal_trace, short).
7. Intentionally omit rare product concerns unless this run’s notes ask for them: push, analytics SDKs, IAP, maps/camera/BLE, full offline mutation queues, deep onboarding, billing, multi-tenant `tenant_id`, locked paid AI vendors, etc.
8. Demo surface only: Home + Settings (or equivalent) showing architecture, theme, env/device facts, optional demo session — foundation copy, not the product.
9. Ship path: runnable locally; README + FOUNDATION.md (what’s in, what’s out, auth, fork, rename, scripts); verify typecheck/lint (or stack equivalent); commit with a clear tagged message; push only if this run asks for a remote.
10. On Windows, prefer project/D: (or E:) installs and caches — don’t fill C:.

## Micro expectations (still flexible)
- One QueryClient / data-layer entry (or stack equivalent); wire focus/reconnect when that is normal for the platform.
- Secrets never in public client env.
- Device/capability helpers only if useful for this family (e.g. gate heavy on-device AI later).
- Haptics / small craft touches where native UX expects them — don’t fake them on web.
- EAS/Vercel/Docker/etc. only as a thin ready profile, not a full DevOps product.

## End of prompt — this run
(Agent: read these few lines as the only run-specific overrides.)
```

---

## This-run stub (you fill; keep short)

```text
TYPE: Expo mobile foundation
STACK lean: Expo + TS + Expo Router; Zustand + TanStack Query preferred
REMOTE: GitHub saadamir1/mobile-foundation on D:\MYAPPS\mobile-foundation
NOTES: auth stub only; no product features; high-craft UI
```

Swap TYPE/STACK/REMOTE/NOTES per foundation (web ops, AI shell, API, …).
