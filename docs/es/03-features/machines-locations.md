# Máquinas, configuraciones, ubicaciones y puntos

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/machines-locations.md)

Solo Admin y Contador.
```mermaid
flowchart LR
  L[Ubicación] --> S[Punto de Venta] --> M[Máquina] --> SL[Slots]
  SU[Configuración] -.configura.-> M
```
- **Ubicaciones**: sitios; el alcance de los operadores se define por ubicación.
- **Puntos de Venta**: lugares dentro de una ubicación; cada uno tiene visitas y métricas.
- **Máquinas**: pertenecen a un punto; sus slots contienen ítems.
- **Configuraciones**: configuraciones reutilizables de máquina.
- **Salud de puntos** (`/insights/spots`): rendimiento por punto.
