# Valoración de inventario vs. Bodega

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/inventory-warehouse.md)

| | Valoración de inventario (`/inventory`) | Bodega (`/warehouse`) |
|-|-------|---------|
| Propósito | Financiero: valor del stock, CPP | Operativo: conteos, ajustes |
| Quién | Admin, Contador | Todos |
| Columnas | Ítem, categoría, cantidades, costo, valor | Nombre, categoría, cantidad en bodega, **Estado** |

- **Estado**: *Stock bajo* (en rojo) o *En stock*.
- **Agregar Ítem** (nuevo SKU / saldo inicial): solo Admin.
- Los Contadores ven la bodega en modo lectura; Operadores y Jefes de Bodega pueden ajustar stock.
- `/operator/inventory` redirige a `/warehouse`.
