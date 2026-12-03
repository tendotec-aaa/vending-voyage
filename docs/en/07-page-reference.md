# 07 · Page reference

[← Back to README](../../README.md) · [Español](../es/07-page-reference.md)

A = Admin, C = Accountant, O = Route Operator, W = Warehouse Manager. "All" = any signed-in user.

| URL | Page | Purpose | Roles |
|-----|------|---------|-------|
| `/login` | Login | Sign in | Public |
| `/signup` | Signup | Create account (Nombres / Apellidos) | Public |
| `/onboarding` | Onboarding | First-time setup steps | All |
| `/` | Admin dashboard | Company stats, quick actions | A, C |
| `/dashboard` | My dashboard | Assigned routes, KPIs, stale spots, pending issues | All |
| `/visits` | Visit reports | List of visits | All |
| `/visits/new` | New visit report | Field form (accepts `location_id`, `spot_id`, `route_id`) | All |
| `/visits/:id` | Visit detail | One visit | All |
| `/routes` | Routes | Plan and assign routes | All |
| `/routes/:id` | Route detail | Stops, status, reconciliation | All |
| `/maintenance` | Maintenance | Tickets | All |
| `/warehouse` | Warehouse (Bodega) | Operational stock, status, adjustments | All |
| `/warehouse/assembly/new` | New assembly | Orden de Ensamble | A, C |
| `/operator/inventory` | — | Redirects to `/warehouse` | All |
| `/inventory` | Inventory valuation | Financial stock value | A, C |
| `/inventory/:id` | Item detail | Item, stock, ledger | A, C |
| `/machines`, `/machines/:id` | Machines | Machine list and detail | A, C |
| `/setups` | Setups | Machine setups | A, C |
| `/locations`, `/locations/:id` | Locations | Sites | A, C |
| `/spots`, `/spots/:id` | Spots | Points of sale | A, C |
| `/suppliers`, `/suppliers/:id` | Suppliers | Supplier records | A, C |
| `/purchases`, `/purchases/new`, `/purchases/:id` | Purchases | Buy and receive stock | A, C |
| `/sales`, `/sales/new`, `/sales/:id` | Sales | Sales orders | A, C |
| `/analytics` | Analytics | General analytics | A, C |
| `/insights/profitability` | Profitability | Ingresos, Gastos, Utilidad Neta | A, C |
| `/insights/items` | Item analytics | Per-item performance | A, C |
| `/insights/spots` | Spot health | Per-spot performance | A, C |
| `/users`, `/users/:id` | Users | Team management | A |
| `/company` | Company profile | Company data | A |
| `/admin/operators` | Operators | Operators and their locations | A |
| `/admin/security` | Security | Roles, scopes, user assignments | A |
| `/settings` | Settings | Appearance, language (Admin) | All |
| `/profile` | Profile | Own profile | All |
| `/notifications` | Notifications | Alerts | All |
| `*` | Not found | 404 | Public |
