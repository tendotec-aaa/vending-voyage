# Routes and reconciliation

[← Back to README](../../../README.md) · [Español](../../es/03-features/routes.md)

## Routes (`/routes`)
Create a route with a date, stops (spots) and a driver. When a non-admin creates a route, they become the driver automatically. Status: scheduled → in progress → completed. Routes can be auto-completed by the system.

## Route detail (`/routes/:id`)
Stops, status, completion time and the **Reconciliation** tab (intended for Admin/Accountant).

## Reconciliation
Per item and slot it compares **System suggested refill** with **Actual refill** (`units_added`).
- **Variance** = actual − suggested; shown in red when above 20%.
- **Suggested Accuracy %** = (items whose |variance| / suggested < 10%) ÷ total items × 100.
- **Under-fill warning**: if actual is more than 30% below suggested **and** the operator left no note, the whole row is highlighted amber with a ⚠️ tooltip.
- **System Verified** badge on auto-completed routes.
- Older visits without `route_id` are matched to the route by date proximity.
