# 11 · Security notes, known limitations and roadmap

[← Back to README](../../README.md) · [Español](../es/11-security-roadmap.md)

## How data is protected
- Supabase Auth for sign-in; every table uses Row-Level Security plus grants.
- Screens are guarded by role (`RequireRole`) and the sidebar hides what a role can't open.
- Operators never see financial pages (inventory valuation, supply chain, insights) or admin pages.
- Accountants never see user management or security.
- Visit submission runs server-side (edge function) with the user's token.

## Known limitations
- Signup stores first/last names in sign-in metadata, but the profile trigger (`handle_new_user_profile`) only copies email and active status.
- Stale Spots exists only on the operator dashboard; no company-wide view for Admin yet.
- `/routes/:id` (including reconciliation) is only sign-in protected, not role-guarded.
- The "Ensamblar Mercadería" button is visible to Operators and Warehouse Managers, but `/warehouse/assembly/new` only allows Admin and Accountant, so they are redirected.

## Roadmap
- Copy Nombres / Apellidos into `user_profiles` via trigger.
- Admin-wide Stale Spots card on `/`.
- Align the assembly button with the route guard.
- Real screenshots in the README.
