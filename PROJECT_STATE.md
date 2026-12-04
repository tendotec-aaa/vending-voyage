# PROJECT_STATE.md — VendRoute ERP (`vending-voyage`)

> **Last updated:** 2026-12-03
> **Purpose:** Single source of truth for fresh sessions so agents do not have to re-discover the codebase from scratch. Read this file first at the start of a session and update it whenever features, routes, database schema, known limitations, or roadmap items change.

## 1. Project Snapshot
- **App:** VendRoute ERP — vending-route ERP for capsule/toy machines (Guayaquil, Ecuador). Default UI language: **Spanish** (`es`), with English (`en`) support via `i18next`.
- **Stack:** React 18 + Vite + TypeScript, Tailwind CSS + shadcn/ui, TanStack React Query, React Router v6, Recharts, i18next, Supabase (Auth, Postgres + RLS, 63 migrations, 2 Edge Functions).
- **Brand & UI:** XCI brand (navy sidebar with collapsible groups, magenta accents, IBM Plex Sans font, transparent XCI logo, open auth screens, breadcrumb top bar).
- **Roles:** `admin`, `accountant`, `route_operator`, `warehouse_manager` (enforced via `RequireRole` and `PermissionGuard` in `src/App.tsx` and `AppSidebar.tsx`, plus Supabase RLS).

## 2. Feature Status Matrix

| Feature | Routes / Entry Points | Status | Est. % Done | Notes |
|---|---|---|---|---|
| **Auth & Onboarding** | `/login`, `/signup`, `/onboarding`, `/profile` | Live | ~90% | Open XCI-branded auth screens; split Nombres/Apellidos on signup. Gap: `handle_new_user_profile` trigger doesn't copy first/last name yet. |
| **Dashboards** | `/` (Admin/Accountant), `/dashboard` (All) | Live | ~85% | Operator KPIs (WoW), Stale Spots (8–9d orange, 10+d red), Pending Issues, assigned routes. Gap: No company-wide Stale Spots card on `/`. |
| **Visit Reports** | `/visits`, `/visits/new`, `/visits/:id` | Live | ~95% | Prefilled from route stop URL params, `localStorage` draft cache, server-side `submit-visit-report` edge function updates slots, stock & tickets. |
| **Routes & Reconciliation** | `/routes`, `/routes/:id` | Live | ~85% | Auto-driver for non-admins, status lifecycle, Reconciliation tab (variance >20% red, accuracy %, under-fill >30% amber warning). Gap: `/routes/:id` lacks `RequireRole` guard. |
| **Warehouse (Bodega)** | `/warehouse` (`/operator/inventory` redirects here) | Live | ~95% | Operational stock counts & adjustments, Low Stock/In Stock status, Admin-only Add Item. |
| **Inventory Valuation** | `/inventory`, `/inventory/:id` | Live | ~95% | Admin/Accountant only; financial stock valuation & CPP (weighted average cost). |
| **Assembly (Ensamble)** | `/warehouse/assembly/new` | Live | ~90% | Converts components → finished goods (`assemblies`, `assembly_components`). Button gated to Admin/Accountant (`isAdmin || isAccountant`). |
| **Supply Chain** | `/suppliers`, `/purchases`, `/sales` (+ `:id`, `/new`) | Live | ~90% | Suppliers, purchase orders with line/global fee allocation to CPP, sales orders (`create_sales_order`). |
| **Machines, Setups & Locations** | `/machines`, `/setups`, `/locations`, `/spots` (+ `:id`) | Live | ~95% | Full asset hierarchy (`Location → Spot → Machine → Slots`) + reusable Setups. Spots auto-named `#1, #2, #3`; Setup dropdown gated to `isAdmin && isEditing`. |
| **Insights & Analytics** | `/analytics`, `/insights/profitability`, `/insights/items`, `/insights/spots` | Live | ~85% | Revenue/COGS/expenses/overhead profitability, item margins, spot health. |
| **Maintenance & Notifications** | `/maintenance`, `/notifications` | Live | ~95% | Tickets (`pending → in_progress → completed`, 4 priorities) + user/role `system_notifications`. |
| **Users, Security & Settings** | `/users`, `/users/:id`, `/company`, `/admin/operators`, `/admin/security`, `/settings` | Live | ~90% | User activation, auto Route Operator role, multi-location assignments, language switcher. |
| **Documentation** | `README.md`, `README.es.md`, `docs/en/*`, `docs/es/*`, `CHANGELOG.md` | Live | ~95% | Bilingual EN/ES docs synced. Gap: README screenshots still marked `_Coming soon._`. |

## 3. Known Limitations & Active Roadmap
The full phased execution backlog lives in [roadmap.md](roadmap.md) (synced via GitHub across all platforms). Active phases:
- **Phase 1 (Quick RBAC & UI Guards):** Hide Assembly button for non-Admin/Accountant; guard `/routes/:id` Reconciliation tab; gate Spot Setup dropdown behind `isAdmin && isEditing`; spot naming `#1, #2, #3`.
- **Phase 2 (Auth & Role Preview):** Sign-in password recovery; `handle_new_user_profile` copying Nombres/Apellidos; Admin *"View As Role"* preview switcher.
- **Phase 3 (Locations, Rent History & Stacked Contracts):** Annual rent increase flag, rent history timeline, Disable/Close with termination date (plus Hard Delete if no history), concurrent contracts + sequential spot numbering (`#N+1...`), private contract file uploads.
- **Phase 4 (Dashboard & Perf):** Admin Stale Spots card on `/`, `React.lazy` route splitting + skeletons, smoke tests, README screenshots.

## 4. Workspace Customizations
- `AGENTS.md` — Ultra-lean root instructions (read/update `PROJECT_STATE.md`, point to conditional rules & on-demand skills).
- `.agents/rules/documentation-sync.md` — Conditional rule (`model_decision`) for EN/ES docs, README, CHANGELOG, and `RequireRole` sync.
- `.agents/rules/supabase-security.md` — Conditional rule (`model_decision`) for RLS policies + `GRANT`s on new tables.
- `.agents/skills/docs-keeper/SKILL.md` — On-demand skill for keeping docs and `PROJECT_STATE.md` in sync.
