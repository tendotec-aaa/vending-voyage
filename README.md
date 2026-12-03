# VendRoute ERP

[Español](README.es.md)

Vending-route ERP for capsule and toy machines, built for field teams in Guayaquil, Ecuador. It covers routes, visit reports, warehouse stock, assembly of goods, purchasing, sales and profitability, with role-based access. The interface is in Spanish by default.

## Who uses it
Admin · Accountant · Route Operator · Warehouse Manager — see [Roles and permissions](docs/en/02-roles-and-permissions.md).

## Features
| Feature | Guide |
|---------|-------|
| Admin and operator dashboards (KPIs, stale spots, pending issues) | [Dashboards](docs/en/03-features/dashboards.md) |
| Visit reports prefilled from routes | [Visit reports](docs/en/03-features/visit-reports.md) |
| Routes and refill reconciliation | [Routes](docs/en/03-features/routes.md) |
| Inventory valuation vs. Warehouse (Bodega) | [Inventory & warehouse](docs/en/03-features/inventory-warehouse.md) |
| Ensamblar Mercadería (assembly orders) | [Assembly](docs/en/03-features/assembly.md) |
| Suppliers, purchases, sales | [Supply chain](docs/en/03-features/supply-chain.md) |
| Machines, setups, locations, spots | [Machines & locations](docs/en/03-features/machines-locations.md) |
| Analytics and profitability | [Insights](docs/en/03-features/insights.md) |
| Maintenance tickets and notifications | [Maintenance](docs/en/03-features/maintenance.md) |
| Signup, onboarding, users, settings | [Users & onboarding](docs/en/03-features/users-onboarding.md) |

## Reference
[Architecture](docs/en/01-architecture.md) · [Database](docs/en/04-database.md) · [Edge functions](docs/en/05-edge-functions.md) · [Translations](docs/en/06-i18n.md) · [Page reference](docs/en/07-page-reference.md) · [Development](docs/en/08-development.md) · [User manuals](docs/en/09-user-manuals.md) · [Glossary & FAQ](docs/en/10-glossary-faq.md) · [Security & roadmap](docs/en/11-security-roadmap.md)

## Screenshots
_Coming soon._

## Quick start
```sh
npm install
npm run dev   # http://localhost:8080
```
Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` and `VITE_SUPABASE_PROJECT_ID` in `.env`, then sign in. Details in [Development](docs/en/08-development.md).

## Tech stack
React + Vite + TypeScript, Tailwind + shadcn/ui, React Query, i18next, Supabase.

## Ownership
Private project. All rights reserved by the owner. See [CHANGELOG](CHANGELOG.md) and [CONTRIBUTING](CONTRIBUTING.md).
