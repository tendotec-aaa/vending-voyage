# Assembly — "Ensamblar Mercadería"

[← Back to README](../../../README.md) · [Español](../../es/03-features/assembly.md)

Turn components into finished goods and save an **Orden de Ensamble** (`assemblies`, `assembly_components`).

**Example**: 500 empty capsules + 500 ninja toys → 500 capped toys. The 1,000 component units are subtracted and 500 finished units added to the warehouse.

## Rules
- Blocked when any component has insufficient stock.
- Page `/warehouse/assembly/new` is allowed for Admin and Accountant (route guard).
- Non-admins can only link an existing finished item; only Admin creates new items.
- The button is hidden for Accountants on the Warehouse page (see [known limitations](../11-security-roadmap.md)).
