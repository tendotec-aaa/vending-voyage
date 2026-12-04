# VendRoute ERP — Living Roadmap & Execution Plan

> **How to use this file (Token-Saving Workflow):**
> 1. This file is the **single source of truth** for planned features, fixes, and ideas across all platforms (GitHub, Antigravity, Lovable).
> 2. Add new ideas anytime under **Inbox / Ideas** or the appropriate phase.
> 3. **Execute one phase per fresh session** (e.g. *"Execute Phase 1 from roadmap.md"*). Agents only need to read `PROJECT_STATE.md` + the target phase here.

---

## Completed Foundation
- [x] Bilingual documentation overhaul (`README.md`, `README.es.md`, `docs/en/*`, `docs/es/*`, `CHANGELOG.md`, `AGENTS.md`, `PROJECT_STATE.md`)
- [x] XCI brand: navy sidebar, magenta accents, IBM Plex Sans font, collapsible sidebar groups, open auth screens, breadcrumb top bar

---

## Phase 1: Quick RBAC, Spot Naming & UI Guard Fixes
_Zero DB migrations — fast, low-token UI/route fixes._
**Recommended Model:** `Flash` (fast, low-cost — small, isolated UI/guard edits with clear file paths).

- [ ] **P1-1 — Hide Assembly button for non-Admin/Accountant** (`src/pages/Warehouse.tsx`)
  - Gate *"Ensamblar Mercadería"* (`/warehouse/assembly/new`) behind `isAdmin || isAccountant` to match `RequireRole` in `src/App.tsx`.
- [ ] **P1-2 — Guard Route Reconciliation tab** (`src/pages/RouteDetail.tsx`)
  - Restrict `<TabsTrigger value="reconciliation">` and `<TabsContent value="reconciliation">` to `hasFinancialAccess` (`admin` or `accountant`).
- [ ] **P1-3 — Gate Setup dropdown in Spot Detail** (`src/pages/SpotDetail.tsx`)
  - Change Setup `<Select>` visibility from `isAdmin` to `isAdmin && isEditing` so Setup can only be changed when Admin activates Edit mode.
- [ ] **P1-4 — Spot auto-naming `#1, #2, #3` + optional suffix** (`src/pages/Locations.tsx`, `src/pages/SpotDetail.tsx`)
  - On location creation, name generated spots `#1`, `#2`, `#3` instead of `Spot 1`, `Spot 2`, `Spot 3`.
  - Allow an optional custom name suffix that always appears after the number (e.g., `#1 - Diagonal al Boleteria Coactur`).

---

## Phase 2: Auth Recovery, Profile Trigger & Admin "View As Role"
_Auth UX, signup metadata fix, and Admin role-inspection mode._
**Recommended Model:** `Flash` (or `Pro` if debugging Supabase auth/trigger edge cases — mostly straightforward auth & hook wiring).

- [ ] **P2-1 — Password recovery on Sign-In** (`src/pages/Login.tsx`, `src/pages/ResetPassword.tsx`, `src/App.tsx`)
  - Add *"Forgot password? / ¿Olvidaste tu contraseña?"* flow on `/login` (`supabase.auth.resetPasswordForEmail`) and `/reset-password` route handling `PASSWORD_RECOVERY` + `updateUser({ password })`.
- [ ] **P2-2 — Copy Nombres / Apellidos in profile trigger** (`supabase/migrations/`)
  - Update `handle_new_user_profile` trigger to copy `first_names` and `last_names` from `raw_user_meta_data` into `user_profiles`.
- [ ] **P2-3 — Admin "View As Role" switcher** (`src/hooks/useUserRole.tsx`, `src/components/layout/AppLayout.tsx`)
  - Admin-only role preview switcher (`admin`, `accountant`, `route_operator`, `warehouse_manager`) stored in `sessionStorage` with a top banner and *"Exit Preview"* button so Admin can verify what each role sees.

---

## Phase 3: Locations Lifecycle, Rent History & Stacked Contracts
_Single batched Supabase migration + Storage bucket + `Locations.tsx` & `LocationDetail.tsx` UI._
**Recommended Model:** `Pro` (high-complexity: batched SQL migration, RLS policies, Storage bucket security, and multi-contract state in `LocationDetail.tsx`).

- [ ] **P3-1 — Batched DB & Storage Migration** (`supabase/migrations/`)
  - `locations`: add `annual_rent_increase` (boolean), `status` (`active` | `disabled` | `closed`), `terminated_at` (date), `termination_reason` (text).
  - `location_rent_history`: `id`, `location_id`, `rent_amount`, `effective_date`, `notes`, `created_by`, `created_at` (RLS + `GRANT`s to `authenticated`).
  - `location_contracts`: `id`, `location_id`, `title`, `contract_term`, `start_date`, `end_date`, `machine_count`, `spot_count`, `rent_amount`, `file_path`, `file_name`, `status` (`active` | `expired` | `terminated`), `notes`, `created_at` (backfill existing location contracts).
  - `spots`: add optional nullable `contract_id` FK → `location_contracts(id)` (`locations` remains top-level parent).
  - Private Supabase Storage bucket `location-contracts` with RLS (Admin upload/delete/read; Accountant read).
- [ ] **P3-2 — Create Location Popup Updates** (`src/pages/Locations.tsx`)
  - Add *"Raises rent prices yearly / Aumenta arriendo anualmente"* checkbox under *Monto de arriendo*.
  - Auto-insert initial `location_rent_history` and `location_contracts` rows on location creation.
- [ ] **P3-3 — Location Disable / Delete Controls** (`src/pages/LocationDetail.tsx`)
  - Admin-only **Disable / Close Location** button recording `terminated_at` date & reason (primary action).
  - Admin-only **Hard Delete** button enabled **only when the location has zero historical visits/transactions**.
- [ ] **P3-4 — Editable Rent Card & Historical Rent View** (`src/pages/LocationDetail.tsx`)
  - Edit current rent & annual increase flag in Edit mode; log new rent changes or manual historical rent entries; display rent history table + `%` total increase since start for negotiation reference.
- [ ] **P3-5 — Multi-Contract & Stacked Expansion Support + File Upload** (`src/pages/LocationDetail.tsx`)
  - Support adding renewals or concurrent/stacked contracts (e.g., adding 6 new spots on top of 6 existing spots).
  - Auto-number newly added spots sequentially from the highest existing spot number (e.g., `#6`, `#7`, `#8` after `#1`–`#5`).
  - Contract file upload & add-contract actions strictly gated behind `isAdmin && isEditing`.

---

## Phase 4: Admin Dashboard, Performance & Verification
**Recommended Model:** `Flash` (or `Pro` for `P4-3` if writing comprehensive E2E/smoke tests — `P4-1` and `P4-2` are well-scoped UI/routing tasks).
- [ ] **P4-1 — Company-wide Stale Spots card on `/`** (`src/pages/Index.tsx`)
- [ ] **P4-2 — Route-level `React.lazy` + `Suspense` & loading skeletons** (`src/App.tsx`)
- [ ] **P4-3 — Automated smoke tests & full EN/ES i18n + docs sync** (`docs-keeper`)

---

## Inbox / New Ideas
_Drop new ideas here from any device before assigning them to a phase:_
- _(Empty — add new ideas here)_
