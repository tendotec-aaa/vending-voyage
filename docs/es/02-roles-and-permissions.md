# 02 · Roles y permisos

[← Volver al README](../../README.es.md) · [English](../en/02-roles-and-permissions.md)

## Roles
| Rol | Código | Para qué sirve |
|-----|--------|----------------|
| Administrador | `admin` | Control total: configuración, usuarios, seguridad, finanzas |
| Contador | `accountant` | Vistas financieras: valoración de inventario, cadena de suministro, análisis |
| Operador de Ruta | `route_operator` | Trabajo de campo: su panel, rutas, reportes de visita, ajustes de bodega |
| Jefe de Bodega | `warehouse_manager` | Control de stock en bodega |

Los roles se guardan en `user_roles` (enum `app_role`) y la app los lee con `useUserRole`.

## Matriz de acceso
Tomada de las guardias `RequireRole` de `src/App.tsx`. ✔ = puede abrir. Las páginas sin guardia solo exigen haber iniciado sesión.

| Área / URL | Admin | Contador | Operador | Jefe Bodega |
|-----------|:----:|:----:|:----:|:----:|
| `/` Panel administrativo | ✔ | ✔ | → `/dashboard` | → `/dashboard` |
| `/dashboard` Mi panel | ✔ | ✔ | ✔ | ✔ |
| `/visits`, `/visits/new`, `/visits/:id` | ✔ | ✔ | ✔ | ✔ |
| `/routes`, `/routes/:id` | ✔ | ✔ | ✔ | ✔ |
| `/maintenance` | ✔ | ✔ | ✔ | ✔ |
| `/warehouse` | ✔ | ✔ | ✔ | ✔ |
| `/warehouse/assembly/new` | ✔ | ✔ | – | – |
| `/inventory`, `/inventory/:id` | ✔ | ✔ | – | – |
| `/machines`, `/setups`, `/locations`, `/spots` (+ detalle) | ✔ | ✔ | – | – |
| `/suppliers`, `/purchases`, `/sales` (+ nuevo, detalle) | ✔ | ✔ | – | – |
| `/analytics`, `/insights/*` | ✔ | ✔ | – | – |
| `/users`, `/company`, `/admin/operators`, `/admin/security` | ✔ | – | – | – |
| `/settings`, `/profile`, `/notifications` | ✔ | ✔ | ✔ | ✔ |

Los usuarios sin permiso son redirigidos (a `/dashboard` por defecto).

## Menú lateral
`src/components/layout/AppSidebar.tsx` **elimina** los enlaces que un rol no puede abrir; nada aparece en gris.
- Panel: Admin/Contador; Mi Panel: Operador.
- Operaciones (Visitas, Rutas, Mantenimiento) y Bodega: todos.
- Activos, Ubicaciones, Cadena de suministro, Análisis: Admin + Contador.
- Negocio (Usuarios, Empresa) y Administración (Operadores, Seguridad): solo Admin.

## Dentro de las páginas
- Bodega: "Agregar Ítem" solo para Admin; "Ensamblar Mercadería" oculto para Contadores; los Contadores no ajustan stock.
- La conciliación del Detalle de Ruta está pensada para Admin/Contador (ver [Rutas](03-features/routes.md)).

## Página de Seguridad — Asignación de Usuarios (`/admin/security`)
- Lista todos los usuarios registrados; el Admin define el rol y el **alcance**: Global o ubicaciones específicas.
- Las ubicaciones son de selección múltiple (casillas); cada una es una fila en `user_location_assignments`.
- Los operadores solo ven datos (pendientes, puntos sin visitar) de sus ubicaciones asignadas.

## Reglas automáticas
- Un usuario recién activado (después del primero) recibe automáticamente **Operador de Ruta** con alcance **Global**.
- Cuando alguien que no es Admin crea una ruta, queda asignado como conductor.

## Reflejo en la base de datos
Cada tabla tiene políticas RLS **y** `GRANT` a nivel de tabla para `authenticated`. Sin el permiso aparece `403 permission denied for table` (le pasó a `user_location_assignments` y se corrigió con una migración). Las comprobaciones de rol usan `has_role()` / `has_permission()`.
