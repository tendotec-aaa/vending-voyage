# 08 · Development and deployment

[← Back to README](../../README.md) · [Español](../es/08-development.md)

## Requirements
Node.js 18+ and npm or bun.

## Setup
```sh
git clone <repo-url> && cd <repo>
npm install          # or: bun install
npm run dev          # http://localhost:8080
```
Scripts: `dev`, `build`, `build:dev`, `lint`, `preview`.

## Environment variables (`.env`)
| Variable | Purpose |
|----------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public (anon) key |
| `VITE_SUPABASE_PROJECT_ID` | Project ref |

## Supabase
The app uses an external Supabase project connected in Lovable. Migrations in `supabase/migrations` and functions in `supabase/functions` are applied to it.

## Publishing
Publish from Lovable (Publish button). Code is synced to GitHub automatically.

## Troubleshooting
| Symptom | Cause / fix |
|---------|-------------|
| Blank screen, "Cannot read properties of null (reading 'useEffect')" | Two React copies. `vite.config.ts` has `resolve.dedupe` for React and `optimizeDeps.include` for React Query — keep them. |
| `403 permission denied for table …` | Table missing `GRANT` to `authenticated`. Add a migration with the grants. |
| Users not shown in User Assignments | Same cause on `user_location_assignments` (fixed). Check grants and that you are Admin. |
