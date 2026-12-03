# Visit reports

[← Back to README](../../../README.md) · [Español](../../es/03-features/visit-reports.md)

Pages: `/visits`, `/visits/new`, `/visits/:id` — all signed-in users.

## Prefill from a link
`/visits/new` reads `location_id`, `spot_id` and `route_id` from the URL and selects them automatically (used by the operator dashboard).

## Filling the form
1. Location and spot.
2. Per machine slot: current reading, units added (refill), removed items.
3. Cash collected.
4. Issues / maintenance problems and notes.

The form is cached on the device (`localStorage`) so an interrupted report is not lost; it is cleared after a successful submit.

## On submit
The `submit-visit-report` edge function saves the visit (tagged with the route), slot snapshots and line items, updates slots, records stock movements and creates maintenance tickets. See [Edge functions](../05-edge-functions.md).
