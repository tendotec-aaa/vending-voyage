# VendRoute ERP

[English](README.md)

ERP de rutas de máquinas expendedoras de cápsulas y juguetes, hecho para equipos de campo en Guayaquil, Ecuador. Cubre rutas, reportes de visita, bodega, ensamble de mercadería, compras, ventas y rentabilidad, con acceso por roles. La interfaz está en español por defecto.

## Quién lo usa
Administrador · Contador · Operador de Ruta · Jefe de Bodega — ver [Roles y permisos](docs/es/02-roles-and-permissions.md).

## Funciones
| Función | Guía |
|---------|------|
| Paneles de administración y operador (KPIs, puntos sin visitar, pendientes) | [Paneles](docs/es/03-features/dashboards.md) |
| Reportes de visita precargados desde rutas | [Reportes de visita](docs/es/03-features/visit-reports.md) |
| Rutas y conciliación de recargas | [Rutas](docs/es/03-features/routes.md) |
| Valoración de inventario vs. Bodega | [Inventario y bodega](docs/es/03-features/inventory-warehouse.md) |
| Ensamblar Mercadería (órdenes de ensamble) | [Ensamble](docs/es/03-features/assembly.md) |
| Proveedores, compras, ventas | [Cadena de suministro](docs/es/03-features/supply-chain.md) |
| Máquinas, configuraciones, ubicaciones, puntos | [Máquinas y ubicaciones](docs/es/03-features/machines-locations.md) |
| Análisis y rentabilidad | [Análisis](docs/es/03-features/insights.md) |
| Tickets de mantenimiento y notificaciones | [Mantenimiento](docs/es/03-features/maintenance.md) |
| Registro, bienvenida, usuarios, configuración | [Usuarios](docs/es/03-features/users-onboarding.md) |

## Referencia
[Arquitectura](docs/es/01-architecture.md) · [Base de datos](docs/es/04-database.md) · [Funciones](docs/es/05-edge-functions.md) · [Traducciones](docs/es/06-i18n.md) · [Páginas](docs/es/07-page-reference.md) · [Desarrollo](docs/es/08-development.md) · [Manuales](docs/es/09-user-manuals.md) · [Glosario y FAQ](docs/es/10-glossary-faq.md) · [Seguridad y hoja de ruta](docs/es/11-security-roadmap.md)

## Capturas
_Próximamente._

## Inicio rápido
```sh
npm install
npm run dev   # http://localhost:8080
```
Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` y `VITE_SUPABASE_PROJECT_ID` en `.env` e inicie sesión. Detalles en [Desarrollo](docs/es/08-development.md).

## Tecnologías
React + Vite + TypeScript, Tailwind + shadcn/ui, React Query, i18next, Supabase.

## Propiedad
Proyecto privado. Todos los derechos reservados. Ver [CHANGELOG](CHANGELOG.md) y [CONTRIBUTING](CONTRIBUTING.md).
