# 04 · Database reference

[← Back to README](../../README.md) · [Español](../es/04-database.md)

Source of truth: `supabase/migrations` (63 files) and `src/integrations/supabase/types.ts`.

## Tables by area
| Area | Tables |
|------|--------|
| Users & security | `user_profiles`, `user_roles`, `app_roles`, `role_permissions`, `user_assignments`, `user_location_assignments` |
| Places | `locations`, `spots` |
| Machines | `machines`, `machine_slots`, `setups` |
| Catalog | `item_details`, `item_types`, `categories`, `subcategories` |
| Stock | `warehouses`, `inventory`, `inventory_ledger`, `inventory_adjustments`, `stock_discrepancy` |
| Assembly | `assemblies`, `assembly_components` |
| Field work | `routes`, `route_stops`, `spot_visits`, `visit_line_items`, `visit_slot_snapshots` |
| Maintenance | `maintenance_tickets` |
| Purchasing | `suppliers`, `purchases`, `purchase_items`, `purchase_line_fees`, `purchase_global_fees`, `receiving_notes`, `receiving_allocations` |
| Sales & finance | `sales`, `sale_items`, `operating_expenses`, `overhead_postings` |
| System | `company_info`, `system_notifications` |

## Relationships
```mermaid
erDiagram
  locations ||--o{ spots : has
  spots ||--o{ machines : hosts
  machines ||--o{ machine_slots : has
  routes ||--o{ route_stops : has
  route_stops }o--|| spots : visits
  spots ||--o{ spot_visits : receives
  routes ||--o{ spot_visits : "route_id"
  spot_visits ||--o{ visit_line_items : contains
  item_details ||--o{ inventory : stocked_as
  warehouses ||--o{ inventory : holds
  item_details ||--o{ inventory_ledger : moves
  assemblies ||--o{ assembly_components : uses
  suppliers ||--o{ purchases : sells
  purchases ||--o{ purchase_items : contains
```

## Key notes
- `inventory_ledger` is the movement log; trigger `sync_inventory_from_ledger` keeps `inventory` quantities in step; `compute_ledger_running_balance` computes balances.
- `spot_visits.route_id` links visits to routes (added later; older visits have none). `routes` has auto-complete columns used for the "System Verified" badge.
- Enums: `app_role` (admin, accountant, route_operator, warehouse_manager…), `ticket_status`, `ticket_priority`, `notification_type`, `expense_category`.

## Database functions
`has_role`, `has_permission`, `get_user_role`, `get_user_scope`, `handle_new_user_profile`, `handle_new_user_role`, `create_user_notification`, `create_role_notification`, `create_sales_order`, `validate_inventory_location`, `sync_inventory_from_ledger`, `compute_ledger_running_balance`, `update_updated_at_column`.

## Security rule
Every new table needs: `ENABLE ROW LEVEL SECURITY`, policies per action, and `GRANT` to `authenticated` (and `service_role`). Without the grant the app gets 403 even with correct policies.

## Migrations
Files are timestamped and applied in order to the connected Supabase project. Never edit an applied migration; add a new one.
