---
trigger: model_decision
description: Apply when adding, removing, or changing app features, routes, roles, or user-facing behavior in VendRoute ERP.
---

# Documentation & Role Matrix Sync

- Every feature or route change must update the matching EN (`docs/en/`) and ES (`docs/es/`) docs, `README.md` / `README.es.md` feature tables, `CHANGELOG.md`, and `PROJECT_STATE.md` (use the `docs-keeper` skill).
- Derive the role matrix in docs from `RequireRole` guards in `src/App.tsx` and `AppSidebar.tsx` as the single source of truth.
