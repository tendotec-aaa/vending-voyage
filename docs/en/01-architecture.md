# 01 · Architecture

[← Back to README](../../README.md) · [Español](../es/01-architecture.md)

## Stack
| Layer | Technology |
|-------|-----------|
| UI | React 18 + Vite + TypeScript, Tailwind CSS, shadcn/ui (Radix) |
| Data fetching | TanStack React Query |
| Routing | React Router (`src/App.tsx`) |
| Translations | i18next + react-i18next (`src/i18n`) |
| Backend | Supabase: Postgres database, Auth, Row-Level Security, Edge Functions |

## Folder map
| Folder | Contents |
|--------|----------|
| `src/pages` | One file per screen (≈44 pages) |
| `src/components/<area>` | Area components: `layout`, `auth`, `dashboard`, `routes`, `visits`, `warehouse`, … and `ui` (shadcn) |
| `src/hooks` | One hook per domain: `useRoutes`, `useWarehouseInventory`, `useAssemblies`, `useOperatorPerformance`, `useUserRole`, `useUserLocations`, … |
| `src/i18n` | `index.ts`, `en.json`, `es.json` |
| `src/integrations/supabase` | Client and generated database types |
| `supabase/migrations` | 63 SQL migrations (schema, policies, grants, functions) |
| `supabase/functions` | `submit-visit-report`, `backfill-visit-metrics` |

## Data flow
```mermaid
flowchart LR
  P[Page] --> H[Domain hook / React Query]
  H --> C[Supabase client]
  C --> RLS[Row-Level Security + grants]
  RLS --> DB[(Postgres)]
  P -- visit submit --> F[Edge function submit-visit-report] --> DB
```

## Conventions
- Screens never query Supabase directly when a domain hook exists; add to the hook instead.
- Access is enforced twice: `RequireRole` route guards in `src/App.tsx` and database policies.
- No literal UI text: every string is a `t('key')` with entries in both `en.json` and `es.json`.
- `vite.config.ts` dedupes React (prevents the "reading 'useEffect'" blank screen).

## Design system (XCI brand)
Tokens live in `src/index.css` and `tailwind.config.ts`.
| Token | Value | Use |
|-------|-------|-----|
| `--background` | #F8FAFC | Page canvas |
| `--card` | #FFFFFF | Cards, popovers |
| `--foreground` | #0F172A | Main text |
| `--muted-foreground` | #475569 | Secondary text |
| `--primary` / `--ring` | Electric magenta #D916CF | Buttons, focus, active link bar |
| `--sidebar-background` | Midnight navy #090D24 | Sidebar |
| `success` / `warning` / `danger` | #059669 / #D97706 / #DC2626 | Profit, stale/pending, negative stock |
- Radius 0.5rem; `.tabular` utility for numbers; `.bg-gradient-brand` (navy → purple) for auth screens.
- XCI logo: transparent `src/assets/xci-logo-transparent.png.asset.json`, rendered by `BrandLogo` (sidebar, auth top bar); favicon `public/favicon.png`.
- Shell: `AppLayout` top bar shows breadcrumbs (Workspace › page), `LanguageMenu` (ES/EN), notifications and an account menu (profile, settings, sign out). Login and Signup use `AuthLayout` (logo header, centered form, footer).
- Dashboard KPI cards use tinted icon badges (emerald revenue, magenta weekly, amber machines, violet spots, sky ARPM, red stockout); every dashboard card title carries an icon.
- Sidebar shows an amber counter of pending maintenance tickets.
- Sidebar groups are collapsible, the menu has a thin scrollbar, and the bottom profile card links to the profile and signs out. Font: IBM Plex Sans (IBM Plex Mono for code).
