# Cadena de suministro

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/supply-chain.md)

Solo Admin y Contador.
- **Proveedores** (`/suppliers`, `/suppliers/:id`): contacto e historial de compras.
- **Compras** (`/purchases`, `/purchases/new`, `/purchases/:id`): líneas, cargos por línea y globales (repartidos en el costo), notas de recepción y asignación a bodegas. Recibir mercadería escribe en el registro de inventario.
- **Ventas** (`/sales`, `/sales/new`, `/sales/:id`): órdenes creadas con `create_sales_order`, que descuentan stock.
