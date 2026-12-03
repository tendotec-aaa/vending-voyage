# Reportes de visita

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/visit-reports.md)

Páginas: `/visits`, `/visits/new`, `/visits/:id` — todos los usuarios con sesión.

## Precarga desde un enlace
`/visits/new` lee `location_id`, `spot_id` y `route_id` de la URL y los selecciona automáticamente (lo usa Mi panel).

## Llenar el formulario
1. Ubicación y punto.
2. Por slot: lectura actual, unidades agregadas (recarga), ítems retirados.
3. Efectivo recaudado.
4. Problemas de mantenimiento y notas.

El formulario se guarda en el dispositivo (`localStorage`) para no perder un reporte interrumpido; se borra al enviarlo con éxito.

## Al enviar
La función `submit-visit-report` guarda la visita (con la ruta), lecturas y líneas, actualiza slots, registra movimientos de stock y crea tickets. Ver [Funciones](../05-edge-functions.md).
