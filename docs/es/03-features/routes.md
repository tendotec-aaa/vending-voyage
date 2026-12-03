# Rutas y conciliación

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/routes.md)

## Rutas (`/routes`)
Cree una ruta con fecha, paradas (puntos) y conductor. Si quien la crea no es Admin, queda como conductor automáticamente. Estados: programada → en curso → completada. El sistema puede completarlas automáticamente.

## Detalle de ruta (`/routes/:id`)
Paradas, estado, hora de finalización y la pestaña **Conciliación** (pensada para Admin/Contador).

## Conciliación
Por ítem y slot compara la **Recarga sugerida por el sistema** con la **Recarga real** (`units_added`).
- **Variación** = real − sugerida; en rojo si supera el 20%.
- **Precisión de sugerencia %** = (ítems con |variación| / sugerida < 10%) ÷ total de ítems × 100.
- **Alerta de recarga baja**: si la real es más de 30% menor que la sugerida **y** el operador no dejó nota, toda la fila se resalta en ámbar con un ⚠️.
- Insignia **Verificado por el Sistema** en rutas completadas automáticamente.
- Las visitas antiguas sin `route_id` se asocian a la ruta por cercanía de fecha.
