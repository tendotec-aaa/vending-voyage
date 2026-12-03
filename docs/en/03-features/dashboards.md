# Dashboards

[← Back to README](../../../README.md) · [Español](../../es/03-features/dashboards.md)

## Admin dashboard (`/`) — Admin, Accountant
Company stats and quick actions. Operators and Warehouse Managers are redirected to `/dashboard`.

## My dashboard (`/dashboard`) — everyone
- **Assigned routes** with progress. Tapping a stop opens `/visits/new?location_id=…&spot_id=…&route_id=…` prefilled.
- **4 KPI cards** (this week vs. last week, `useOperatorPerformance`): Visits, Issues, Tickets resolved, Cash collected — each with the week-over-week change.
- **Stale Spots** card: spots in the operator's assigned locations not visited for 8+ days. Dialog colours: **orange 8–9 days**, **red 10+ days**.
- **Pending Issues**: stock discrepancies and open maintenance tickets for the operator's locations (`useUserLocations`).
