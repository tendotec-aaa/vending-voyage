# Paneles

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/dashboards.md)

## Panel administrativo (`/`) — Admin, Contador
Estadísticas de la empresa y accesos rápidos. Operadores y Jefes de Bodega son redirigidos a `/dashboard`.

## Mi panel (`/dashboard`) — todos
- **Rutas asignadas** con su avance. Al tocar una parada se abre `/visits/new?location_id=…&spot_id=…&route_id=…` precargado.
- **4 tarjetas KPI** (esta semana vs. la anterior, `useOperatorPerformance`): Visitas, Problemas, Tickets resueltos, Efectivo recaudado, cada una con su variación semanal.
- **Puntos sin visitar**: puntos de las ubicaciones asignadas sin visita por 8+ días. Colores: **naranja 8–9 días**, **rojo 10+ días**.
- **Pendientes**: discrepancias de stock y tickets abiertos de las ubicaciones del operador (`useUserLocations`).
