# Reusable prompt — industry foundation templates

Use this when asking an agent to create a **clean, forkable foundation** (mobile, web, AI app shell, etc.). Fill the `{{…}}` blocks; keep the rules.

---

## Prompt (copy from here)

```text
You are building a reusable INDUSTRY FOUNDATION TEMPLATE — not a product.

GOAL
Create a professional, forkable starter on {{DRIVE_OR_PATH}} named {{REPO_NAME}} that I will reuse for many future apps. Push to GitHub {{GITHUB_USER}}/{{REPO_NAME}} when done. Keep this repo product-agnostic forever.

PRODUCT TYPE FOR THIS FOUNDATION
{{TYPE}}  // e.g. Expo mobile | Next.js web ops | AI chat shell | Python API service

STACK PREFERENCES (use unless industry strongly disagrees)
{{STACK}}  // e.g. Expo SDK latest + TS + Expo Router | Next.js App Router + TS | FastAPI + …

NON-NEGOTIABLES
1. Foundation stays SEPARATE from any first product. Do not bake survival/chat/domain features into this repo.
2. Future apps = new repos via GitHub Fork or “Use this template”. Document that clearly.
3. Include COMMON essentials every serious app of this type needs. Skip rare/niche features (push, IAP, maps, analytics SDKs, full OAuth vendor lock-in, offline mutation queues, etc.) unless I list them under MUST INCLUDE.
4. Auth: optional pluggable STUB only (session storage + gate flag OFF by default). Do NOT force end-to-end vendor auth. Document how a product fork wires Supabase/Firebase/custom JWT later.
5. UI must be professional, sleek, modern, detail-oriented, high craft — design tokens (color, space, radius, elevation), light/dark (or system), shared primitives (Screen/Layout, Card, Button, Empty, ErrorBoundary). No generic AI-slop purple gradients / cream-serif clichés unless the product brand requires it.
6. Architecture: clear folders (app routes, components/foundation, lib, features, providers, store/state, i18n, docs). Features folder empty of product logic except optional auth stub.
7. Data: client state + server-state pattern appropriate to stack (e.g. Zustand + TanStack Query on RN/web). HTTP helper with timeout + typed errors. Env via public vars only — never ship secrets.
8. Offline/network awareness where relevant (banner / query online manager) — not a full sync engine.
9. i18n dictionary hook ready (EN minimum; same shape for more locales).
10. ErrorBoundary / global failure UX with retry.
11. Build + CI: config for the platform’s standard ship path (e.g. EAS / Vercel / Docker) + CI typecheck/lint.
12. Docs: README + FOUNDATION.md covering fork meaning, what’s included, what’s intentionally excluded, auth policy, how to rename identity, scripts.
13. Discussion/Milestones.md + terminal_trace.md (short history; D:/E: caches preferred on Windows; don’t fill C:).
14. Before coding: briefly search current industry best practices for THIS foundation type; adopt common patterns; reject rare bloat. State what you included vs skipped and why (short).
15. Verify: typecheck/lint (or equivalent) must pass. Commit with tagged message; push if I asked for GitHub.
16. Installs/caches on {{CACHE_ROOT}} when on Windows (e.g. D:\MYAPPS\.npm-cache) — keep C: light.

MUST INCLUDE (override the “rare skip” list only for these)
{{MUST_INCLUDE}}  // e.g. none | secure session stub | Query + focus/online | …

MUST NOT INCLUDE
{{MUST_NOT}}  // e.g. product screens for X | paid AI cloud required | tenant_id multi-tenant nonsense |

FIRST DEMO SCREENS (foundation-only copy)
Minimal Home + Settings (or equivalent): show architecture, theme toggle, device/env facts, optional demo session — not the product.

DELIVERABLES
- Working template runnable locally
- GitHub repo + short README
- docs/FOUNDATION.md (fork / auth / essentials checklist)
- Clean tree ready to fork for product #1 later

CONSTRAINTS / TONE
- Accurate; no invented “essentials.”
- Prefer one solid foundation over a kitchen-sink mega-boilerplate.
- After ship: tell me fork next steps for the first product in 3–5 lines.
```

---

## Fill examples

### Mobile (what we just did)
- TYPE: Expo mobile
- STACK: Expo latest + TS + Expo Router + Zustand + TanStack Query
- MUST INCLUDE: SecureStore auth stub, offline banner, haptics, device tier, EAS + CI
- MUST NOT: survival docs, LLM, forced login

### Web ops / SaaS shell
- TYPE: Next.js web
- STACK: Next App Router + TS + TanStack Query + shared UI tokens
- MUST INCLUDE: layout shell, theme, API client, auth stub (cookie/session placeholder)
- MUST NOT: full RBAC matrix, billing, multi-tenant unless asked

### AI app shell
- TYPE: AI chat / agent UI shell
- STACK: {{web or mobile}} + message list primitives + provider interface stub
- MUST INCLUDE: pluggable model provider interface, message cap / BYO key hooks, no hardcoded paid API requirement
- MUST NOT: trained weights, one locked vendor, spy/tracking features

---

## Short “add-on” line you can paste under any run

```text
Search industry foundation/boilerplate practices for this stack first. Include only widely used essentials. Keep rare features out. Auth optional stub. UI high craft. Repo is template-only — products fork separately.
```
