# 05 · Funciones del servidor (Edge Functions)

[← Volver al README](../../README.es.md) · [English](../en/05-edge-functions.md)

## submit-visit-report
La llama `/visits/new` al enviar.
- **Autenticación**: exige el token del usuario; sin él responde 401.
- **Entrada**: datos de la visita (punto, ubicación, `route_id` opcional, lecturas por slot, recargas, efectivo, notas, problemas).
- **Escribe**: `spot_visits` (con `route_id`), `visit_slot_snapshots`, `visit_line_items`, actualiza `machine_slots`, registra movimientos en `inventory_ledger` / `inventory_adjustments` y crea `maintenance_tickets` por los problemas reportados.
- **Errores**: 401 no autorizado; 500 con mensaje ante cualquier fallo.

## backfill-visit-metrics
Tarea de mantenimiento puntual que recalcula métricas de `spot_visits` antiguas y resúmenes de puntos/ubicaciones. Ejecútela tras cambiar cómo se calculan las métricas.

## Despliegue y registros
Las funciones están en `supabase/functions/<nombre>/index.ts` y se despliegan automáticamente. Los registros están en los logs de funciones del proyecto Supabase conectado.
