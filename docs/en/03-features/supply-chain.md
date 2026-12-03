# Supply chain

[← Back to README](../../../README.md) · [Español](../../es/03-features/supply-chain.md)

Admin and Accountant only.
- **Suppliers** (`/suppliers`, `/suppliers/:id`): contact and purchase history.
- **Purchases** (`/purchases`, `/purchases/new`, `/purchases/:id`): line items, line and global fees (spread into item cost), receiving notes and allocations to warehouses. Receiving stock writes to the inventory ledger.
- **Sales** (`/sales`, `/sales/new`, `/sales/:id`): sales orders created via `create_sales_order`, reducing stock.
