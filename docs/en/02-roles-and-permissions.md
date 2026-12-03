# 02 · Roles and permissions

[← Back to README](../../README.md) · [Español](../es/02-roles-and-permissions.md)

## Roles
| Role | Code | Purpose |
|------|------|---------|
| Admin | `admin` | Full control: setup, users, security, finances |
| Accountant | `accountant` | Financial views: inventory valuation, supply chain, insights |
| Route Operator | `route_operator` | Field work: own dashboard, routes, visit reports, warehouse adjustments |
| Warehouse Manager | `warehouse_manager` | Warehouse stock control |

Roles are stored in `user_roles` (enum `app_role`) and read in the app by `useUserRole`.

## Access matrix
Taken from the `RequireRole` guards in `src/App.tsx`. ✔ = can open. Pages with no guard only require being signed in.

| Area / URL | Admin | Accountant | Operator | Warehouse Mgr |
|-----------|:----:|:----:|:----:|:----:|
| `/` Admin dashboard | ✔ | ✔ | → `/dashboard` | → `/dashboard` |
| `/dashboard` My dashboard | ✔ | ✔ | ✔ | ✔ |
| `/visits`, `/visits/new`, `/visits/:id` | ✔ | ✔ | ✔ | ✔ |
| `/routes`, `/routes/:id` | ✔ | ✔ | ✔ | ✔ |
| `/maintenance` | ✔ | ✔ | ✔ | ✔ |
| `/warehouse` | ✔ | ✔ | ✔ | ✔ |
| `/warehouse/assembly/new` | ✔ | ✔ | – | – |
| `/inventory`, `/inventory/:id` | ✔ | ✔ | – | – |
| `/machines`, `/setups`, `/locations`, `/spots` (+ detail) | ✔ | ✔ | – | – |
| `/suppliers`, `/purchases`, `/sales` (+ new, detail) | ✔ | ✔ | – | – |
| `/analytics`, `/insights/*` | ✔ | ✔ | – | – |
| `/users`, `/company`, `/admin/operators`, `/admin/security` | ✔ | – | – | – |
| `/settings`, `/profile`, `/notifications` | ✔ | ✔ | ✔ | ✔ |

Blocked users are redirected (to `/dashboard` by default).

## Sidebar
`src/components/layout/AppSidebar.tsx` **removes** links a role cannot open — nothing is shown greyed out.
- Dashboard: Admin/Accountant; My Dashboard: Operator.
- Operations (Visits, Routes, Maintenance) and Warehouse: everyone.
- Assets, Locations, Supply chain, Insights: Admin + Accountant.
- Business (Users, Company) and Administration (Operators, Security): Admin only.

## Inside pages
- Warehouse: "Add Item" only for Admin; "Ensamblar Mercadería" hidden for Accountants; Accountants cannot adjust stock.
- Route Detail reconciliation is meant for Admin/Accountant (see [Routes](03-features/routes.md)).

## Security page — User Assignments (`/admin/security`)
- Lists every registered user; Admin sets the role and the **scope**: Global or specific locations.
- Locations are a multiple choice (checkbox list); each choice is a row in `user_location_assignments`.
- Operators only see data (pending issues, stale spots) for their assigned locations.

## Automatic rules
- A newly activated user (after the first) automatically gets **Route Operator** with **Global** scope.
- When a non-admin creates a route, they are set as its driver automatically.

## Database mirror
Every table has RLS policies **and** table-level `GRANT`s for `authenticated`. A missing grant gives `403 permission denied for table` (this happened to `user_location_assignments` and was fixed by a migration). Role checks use the `has_role()` / `has_permission()` functions.
