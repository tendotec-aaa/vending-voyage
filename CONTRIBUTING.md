# Contributing / Cómo contribuir

## Workflow
- Small, focused commits with a clear message describing the user-visible change.
- Work in Lovable or locally; both sync with GitHub.

## Adding a page
1. Create it in `src/pages` and add the route in `src/App.tsx` wrapped in `ProtectedRoute` and, if restricted, `RequireRole`.
2. Add the sidebar link in `AppSidebar.tsx` only for roles that can open it.
3. Add every string to `en.json` and `es.json`.
4. Update docs (checklist below).

## Adding a table
New migration with the table, `ENABLE ROW LEVEL SECURITY`, policies, and `GRANT` to `authenticated`. Never edit applied migrations.

## Docs checklist
Every change updates, in **both** `docs/en` and `docs/es`:
- Page added/changed → 07 page reference, 02 roles matrix, the feature guide, both READMEs.
- Role or guard → 02 roles, 11 security.
- Table/policy/function → 04 database. Edge function → 05.
- New term → 06 translations glossary.
- Always a line in `CHANGELOG.md`.
