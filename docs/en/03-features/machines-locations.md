# Machines, setups, locations and spots

[← Back to README](../../../README.md) · [Español](../../es/03-features/machines-locations.md)

Admin and Accountant only.
```mermaid
flowchart LR
  L[Location] --> S[Spot / Punto de Venta] --> M[Machine] --> SL[Slots]
  SU[Setup] -.configures.-> M
```
- **Locations**: sites; operators are scoped to locations.
- **Spots**: places within a location; each has visits and health metrics.
- **Machines**: belong to a spot; slots hold items.
- **Setups**: reusable machine configurations.
- **Spot health** (`/insights/spots`): per-spot performance.
