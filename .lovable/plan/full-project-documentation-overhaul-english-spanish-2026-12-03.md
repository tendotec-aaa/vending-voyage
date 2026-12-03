# Full Project Documentation Overhaul (English + Spanish)

## Goal
Replace the short default README with a complete documentation set describing every feature built so far, in English and Spanish. Files live in the repository, so they appear on GitHub automatically after saving. No app behaviour changes.

## Folder layout

```text
README.md              English overview (links to README.es.md)
README.es.md           Spanish overview
CHANGELOG.md           History of updates (bilingual entries)
CONTRIBUTING.md        How to work on the project
docs/en/...            English guides (list below)
docs/es/...            Same guides in Spanish, same file names
```

## What each document contains

### README (EN / ES)
- What the app is: a vending-route ERP for capsule/toy machines, built for Guayaquil field teams.
- Feature list in one line each, with links to the detailed guides.
- Screenshots placeholder section (filled later with real captures).
- Quick start: install, environment variables, run, sign in.
- Who uses it: Admin, Accountant, Route Operator, Warehouse Manager.
- Tech stack summary and licence/ownership note.

### 01 Architecture
- Stack: React + Vite + TypeScript, Tailwind + shadcn/ui, React Query, React Router, i18next, Supabase (database, auth, edge functions).
- Folder map: what lives in src/pages, src/components (by area), src/hooks, src/i18n, supabase/migrations, supabase/functions.
- Data flow diagram: page → hook → Supabase query → row-level security → result.
- Conventions: one hook per domain (useRoutes, useWarehouseInventory, etc.), shared UI components, translation keys instead of literal text.

### 02 Roles and permissions
- Description of each role and what it is for.
- Full access matrix (every page × every role, view / edit / none), taken from the route guards.
- How the sidebar hides links the user cannot open (no greyed-out items).
- Security page: User Assignments tab, assigning roles, scope (global vs. locations), selecting multiple locations per user.
- Automatic rules: first activation of a new user gives Route Operator with global scope; non-admins creating a route become its driver.
- How database security mirrors the screen rules (policies and grants), including the fix for the missing location-assignment permissions.

### 03 Feature guides (one file each)
- **Dashboards**: Admin dashboard (stats, quick actions); Operator dashboard (assigned routes, progress, 4 weekly KPI cards — visits, issues, tickets resolved, cash — with week-over-week change; Stale Spots card and dialog, 8–10 days orange, 10+ red, filtered to the operator's locations); tapping a route stop opens a prefilled visit report.
- **Visit reports**: form sections step by step, how location/spot/route are preloaded from the link, saving drafts locally, what happens on submit (submit-visit-report function, stock movements, linking the visit to its route).
- **Routes**: creating, scheduling, assigning drivers, statuses; Route Detail page; Reconciliation tab — suggested vs. actual refill per item and slot, variance colours (red over 20%), Suggested Accuracy % formula, under-fill warning (actual more than 30% below suggested with no note), "System Verified" badge for auto-completed routes, fallback matching for older routes.
- **Business Inventory vs. Warehouse**: why they are split (financial vs. operational), columns of each, Low Stock / In Stock status, who can adjust stock.
- **Assembly ("Ensamblar Mercadería" / "Orden de Ensamble")**: example (500 capsules + 500 toys → 500 finished), stock deducted and added, blocked when components are short, only Admins create new items.
- **Supply chain**: suppliers, purchases and receiving stock, sales, detail pages.
- **Machines, setups, locations, spots**: how they relate, spot health page.
- **Insights**: analytics, profitability (Ingresos, Gastos, Utilidad Neta), item analytics, spot analytics; formulas used.
- **Maintenance and notifications**: tickets lifecycle, who receives alerts.
- **Users and onboarding**: signup with Nombres / Apellidos, onboarding steps, activation by admin, profile page, company profile, settings and language switcher.

### 04 Database reference
- Every table with purpose and key columns (from the 63 migrations and generated types).
- Relationships diagram (locations → spots → machines/setups; routes → stops → visits → line items; items → warehouse stock → assemblies).
- Security policies summary per table and the rule that every new table needs grants plus policies.
- How migrations are organised and applied.

### 05 Edge functions
- submit-visit-report: inputs, validation, what it writes, error cases.
- backfill-visit-metrics: purpose and when to run it.
- How to deploy and view logs.

### 06 Translations (i18n)
- Spanish is the default; operators always start in Spanish; admins can switch in Settings, choice remembered on the device.
- Where translation files are, how keys are grouped, how to add a new string in both languages.
- Glossary of local terms: Bodega, Puntos de Venta, Mercadería, CPP, Ingresos, Gastos, Utilidad Neta.

### 07 Page reference
- Table of every URL (about 45) with page name, purpose and roles allowed.

### 08 Development and deployment
- Requirements, install, scripts, environment variables, connecting the Supabase project, publishing.
- Troubleshooting: blank screen from duplicate React copies (fixed in Vite config), "permission denied" on new tables, users not appearing in assignments.

### CHANGELOG
- Chronological entries: RBAC audit and inventory/warehouse split; auto-driver, auto-role, multi-location; prefilled visit from route; route reconciliation and under-fill warning; Spanish translation and full string sweep; assembly workflow; signup names and operator performance; assignments permission fix; Supabase project reconnection.

### CONTRIBUTING
- Branching and commit style, adding a page (route guard + sidebar + translations + docs), adding a table (migration + grants + policies), keeping both languages of docs in sync.

## Suggested extras (included unless you say otherwise)
- **User manual per role** (EN/ES): short step-by-step guides "A day as an Operator", "Month-end for Accountants", "Admin setup checklist" — the most useful piece for field staff.
- **Glossary** of business terms.
- **FAQ / troubleshooting** for common field problems.
- **Security notes**: how data is protected, what each role can never see.
- **Roadmap / known limitations**: e.g. trigger for first/last names, admin-wide stale spots view.

## Documentation upkeep skill
A project skill, "docs-keeper", saved so it runs automatically on every future change:
- **When it applies**: any change that adds, edits or removes a page, feature, role rule, table, function, translation or setting.
- **What it requires**: update the matching English and Spanish guide, the page reference, the role matrix, the database reference and add a CHANGELOG entry in the same change; remove docs for deleted features.
- **Checklist**: a short list of which document each kind of change touches, so nothing is skipped.
- **Final check**: before finishing any task, confirm docs mention the change and internal links still work.
- A one-line rule is also added to AGENTS.md pointing to the skill, as a backup.

## How it will be done
1. Re-read pages, hooks, route guards, migrations and functions so every statement matches the real code.
2. Write the English docs, then the Spanish versions with the same structure.
3. Write CHANGELOG, CONTRIBUTING and update AGENTS.md with short architecture rules.
4. Create and activate the docs-keeper skill.
5. Check all internal links resolve.

## Technical details
- Documentation only; no source, database or function changes.
- Diagrams in Mermaid (rendered by GitHub).
- Role matrix derived from App.tsx RequireRole guards and the sidebar config.
