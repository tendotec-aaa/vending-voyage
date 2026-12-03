# 05 · Edge functions

[← Back to README](../../README.md) · [Español](../es/05-edge-functions.md)

## submit-visit-report
Called by `/visits/new` on submit.
- **Auth**: requires the user's token; returns 401 without it.
- **Input**: visit payload (spot, location, optional `route_id`, slot readings, refills, cash, notes, issues).
- **Writes**: `spot_visits` (tagged with `route_id`), `visit_slot_snapshots`, `visit_line_items`, updates `machine_slots`, records stock moves in `inventory_ledger` / `inventory_adjustments`, and creates `maintenance_tickets` for reported issues.
- **Errors**: 401 unauthorized, 500 with a message on any failure.

## backfill-visit-metrics
One-off maintenance job that recalculates metrics on older `spot_visits` and spot/location summaries. Run it after changing how visit metrics are computed.

## Deploy and logs
Functions live in `supabase/functions/<name>/index.ts` and deploy automatically with the project. Logs are in the connected Supabase project's function logs.
