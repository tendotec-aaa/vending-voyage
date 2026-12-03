# Ensamble — "Ensamblar Mercadería"

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/assembly.md)

Convierte componentes en producto terminado y guarda una **Orden de Ensamble** (`assemblies`, `assembly_components`).

**Ejemplo**: 500 cápsulas vacías + 500 juguetes ninja → 500 juguetes encapsulados. Se restan las 1.000 unidades de componentes y se suman 500 unidades terminadas a la bodega.

## Reglas
- Se bloquea si algún componente no tiene stock suficiente.
- La página `/warehouse/assembly/new` admite Admin y Contador (guardia de ruta).
- Quien no es Admin solo puede vincular un ítem terminado existente; solo el Admin crea ítems nuevos.
- El botón se oculta para Contadores en Bodega (ver [limitaciones](../11-security-roadmap.md)).
