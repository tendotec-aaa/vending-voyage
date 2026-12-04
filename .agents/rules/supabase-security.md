---
trigger: model_decision
description: Apply when creating or modifying Supabase SQL migrations, tables, views, or database functions.
---

# Supabase RLS & Grants

- Every new table must include Row-Level Security (RLS) policies **and** explicit `GRANT` statements to `authenticated` (missing grants caused 403 errors previously).
- Update `PROJECT_STATE.md` if schema changes affect documented features or known limitations.
