# 04 · Referencia de base de datos

[← Volver al README](../../README.es.md) · [English](../en/04-database.md)

Fuente: `supabase/migrations` (63 archivos) y `src/integrations/supabase/types.ts`.

## Tablas por área
| Área | Tablas |
|------|--------|
| Usuarios y seguridad | `user_profiles`, `user_roles`, `app_roles`, `role_permissions`, `user_assignments`, `user_location_assignments` |
| Lugares | `locations`, `spots` |
| Máquinas | `machines`, `machine_slots`, `setups` |
| Catálogo | `item_details`, `item_types`, `categories`, `subcategories` |
| Stock | `warehouses`, `inventory`, `inventory_ledger`, `inventory_adjustments`, `stock_discrepancy` |
| Ensamble | `assemblies`, `assembly_components` |
| Campo | `routes`, `route_stops`, `spot_visits`, `visit_line_items`, `visit_slot_snapshots` |
| Mantenimiento | `maintenance_tickets` |
| Compras | `suppliers`, `purchases`, `purchase_items`, `purchase_line_fees`, `purchase_global_fees`, `receiving_notes`, `receiving_allocations` |
| Ventas y finanzas | `sales`, `sale_items`, `operating_expenses`, `overhead_postings` |
| Sistema | `company_info`, `system_notifications` |

## Relaciones
```mermaid
erDiagram
  locations ||--o{ spots : tiene
  spots ||--o{ machines : aloja
  machines ||--o{ machine_slots : tiene
  routes ||--o{ route_stops : tiene
  route_stops }o--|| spots : visita
  spots ||--o{ spot_visits : recibe
  routes ||--o{ spot_visits : "route_id"
  spot_visits ||--o{ visit_line_items : contiene
  item_details ||--o{ inventory : stock
  warehouses ||--o{ inventory : guarda
  item_details ||--o{ inventory_ledger : movimientos
  assemblies ||--o{ assembly_components : usa
  suppliers ||--o{ purchases : vende
  purchases ||--o{ purchase_items : contiene
```

## Notas clave
- `inventory_ledger` es el registro de movimientos; el trigger `sync_inventory_from_ledger` mantiene `inventory` al día; `compute_ledger_running_balance` calcula saldos.
- `spot_visits.route_id` vincula visitas con rutas (agregado después; las visitas antiguas no lo tienen). `routes` tiene columnas de auto-completado usadas por la insignia "Verificado por el Sistema".
- Enums: `app_role`, `ticket_status`, `ticket_priority`, `notification_type`, `expense_category`.

## Funciones de base de datos
`has_role`, `has_permission`, `get_user_role`, `get_user_scope`, `handle_new_user_profile`, `handle_new_user_role`, `create_user_notification`, `create_role_notification`, `create_sales_order`, `validate_inventory_location`, `sync_inventory_from_ledger`, `compute_ledger_running_balance`, `update_updated_at_column`.

## Regla de seguridad
Toda tabla nueva necesita: `ENABLE ROW LEVEL SECURITY`, políticas por acción y `GRANT` a `authenticated` (y `service_role`). Sin el permiso la app recibe 403 aunque las políticas estén bien.

## Migraciones
Los archivos tienen fecha y se aplican en orden al proyecto Supabase conectado. Nunca edite una migración aplicada; cree una nueva.
