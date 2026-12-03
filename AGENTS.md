
## Documentation
- Every change updates the matching EN and ES docs, README feature tables and CHANGELOG (docs-keeper skill). Why: docs must always match the app.
- Role matrix in docs is derived from `RequireRole` guards in `src/App.tsx` and `AppSidebar.tsx`. Why: single source of truth.
- Every new table needs RLS policies plus table GRANTs to authenticated. Why: missing grants caused 403s before.
