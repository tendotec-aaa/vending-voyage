---
name: docs-keeper
description: >-
  Use when a feature, route, role guard, or database schema changes and
  PROJECT_STATE.md, EN/ES docs, README feature tables, and CHANGELOG need to be
  updated in sync.
---

# Docs Keeper

1. Check `src/App.tsx` (`RequireRole`, `PermissionGuard`) and `AppSidebar.tsx` if roles or routes changed.
2. Update `PROJECT_STATE.md` (Feature Status Matrix, Known Limitations, Roadmap).
3. Update matching `docs/en/` and `docs/es/` files.
4. Update `README.md`, `README.es.md`, and `CHANGELOG.md` (newest first, bilingual EN / ES).
