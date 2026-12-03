# Inventory valuation vs. Warehouse (Bodega)

[← Back to README](../../../README.md) · [Español](../../es/03-features/inventory-warehouse.md)

| | Inventory valuation (`/inventory`) | Warehouse (`/warehouse`) |
|-|-------|---------|
| Purpose | Financial: stock value, CPP | Operational: counts, adjustments |
| Who | Admin, Accountant | Everyone |
| Columns | Item, category, quantities, cost, value | Item name, category, warehouse qty, **Status** |

- **Status**: *Low Stock* (shown in red) or *In Stock*.
- **Add Item** (new SKU / initial balance): Admin only.
- Accountants view the warehouse read-only; Operators and Warehouse Managers can adjust stock.
- `/operator/inventory` redirects to `/warehouse`.
