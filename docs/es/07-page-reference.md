# 07 · Referencia de páginas

[← Volver al README](../../README.es.md) · [English](../en/07-page-reference.md)

A = Admin, C = Contador, O = Operador de Ruta, B = Jefe de Bodega. "Todos" = cualquier usuario con sesión.

| URL | Página | Propósito | Roles |
|-----|--------|-----------|-------|
| `/login` | Inicio de sesión | Entrar | Público |
| `/signup` | Registro | Crear cuenta (Nombres / Apellidos) | Público |
| `/onboarding` | Bienvenida | Pasos iniciales | Todos |
| `/` | Panel administrativo | Estadísticas, accesos rápidos | A, C |
| `/dashboard` | Mi panel | Rutas asignadas, KPIs, puntos sin visitar, pendientes | Todos |
| `/visits` | Reportes de visita | Lista de visitas | Todos |
| `/visits/new` | Nuevo reporte | Formulario de campo (acepta `location_id`, `spot_id`, `route_id`) | Todos |
| `/visits/:id` | Detalle de visita | Una visita | Todos |
| `/routes` | Rutas | Planificar y asignar rutas | Todos |
| `/routes/:id` | Detalle de ruta | Paradas, estado, conciliación | Todos |
| `/maintenance` | Mantenimiento | Tickets | Todos |
| `/warehouse` | Bodega | Stock operativo, estado, ajustes | Todos |
| `/warehouse/assembly/new` | Nuevo ensamble | Orden de Ensamble | A, C |
| `/operator/inventory` | — | Redirige a `/warehouse` | Todos |
| `/inventory` | Valoración de inventario | Valor financiero del stock | A, C |
| `/inventory/:id` | Detalle de ítem | Ítem, stock, movimientos | A, C |
| `/machines`, `/machines/:id` | Máquinas | Lista y detalle | A, C |
| `/setups` | Configuraciones | Configuraciones de máquina | A, C |
| `/locations`, `/locations/:id` | Ubicaciones | Sitios | A, C |
| `/spots`, `/spots/:id` | Puntos de Venta | Puntos | A, C |
| `/suppliers`, `/suppliers/:id` | Proveedores | Registros de proveedores | A, C |
| `/purchases`, `/purchases/new`, `/purchases/:id` | Compras | Comprar y recibir mercadería | A, C |
| `/sales`, `/sales/new`, `/sales/:id` | Ventas | Órdenes de venta | A, C |
| `/analytics` | Análisis | Análisis general | A, C |
| `/insights/profitability` | Rentabilidad | Ingresos, Gastos, Utilidad Neta | A, C |
| `/insights/items` | Análisis por ítem | Rendimiento por ítem | A, C |
| `/insights/spots` | Salud de puntos | Rendimiento por punto | A, C |
| `/users`, `/users/:id` | Usuarios | Gestión del equipo | A |
| `/company` | Perfil de empresa | Datos de la empresa | A |
| `/admin/operators` | Operadores | Operadores y sus ubicaciones | A |
| `/admin/security` | Seguridad | Roles, alcances, asignaciones | A |
| `/settings` | Configuración | Apariencia, idioma (Admin) | Todos |
| `/profile` | Perfil | Perfil propio | Todos |
| `/notifications` | Notificaciones | Alertas | Todos |
| `*` | No encontrado | 404 | Público |
