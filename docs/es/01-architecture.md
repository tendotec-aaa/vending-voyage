# 01 · Arquitectura

[← Volver al README](../../README.es.md) · [English](../en/01-architecture.md)

## Tecnologías
| Capa | Tecnología |
|------|-----------|
| Interfaz | React 18 + Vite + TypeScript, Tailwind CSS, shadcn/ui (Radix) |
| Datos | TanStack React Query |
| Navegación | React Router (`src/App.tsx`) |
| Traducciones | i18next + react-i18next (`src/i18n`) |
| Backend | Supabase: base de datos Postgres, Auth, Row-Level Security, Edge Functions |

## Mapa de carpetas
| Carpeta | Contenido |
|---------|-----------|
| `src/pages` | Un archivo por pantalla (≈44 páginas) |
| `src/components/<área>` | Componentes por área: `layout`, `auth`, `dashboard`, `routes`, `visits`, `warehouse`… y `ui` (shadcn) |
| `src/hooks` | Un hook por dominio: `useRoutes`, `useWarehouseInventory`, `useAssemblies`, `useOperatorPerformance`, `useUserRole`, `useUserLocations`… |
| `src/i18n` | `index.ts`, `en.json`, `es.json` |
| `src/integrations/supabase` | Cliente y tipos generados |
| `supabase/migrations` | 63 migraciones SQL (esquema, políticas, permisos, funciones) |
| `supabase/functions` | `submit-visit-report`, `backfill-visit-metrics` |

## Flujo de datos
```mermaid
flowchart LR
  P[Página] --> H[Hook de dominio / React Query]
  H --> C[Cliente Supabase]
  C --> RLS[Row-Level Security + permisos]
  RLS --> DB[(Postgres)]
  P -- enviar visita --> F[Función submit-visit-report] --> DB
```

## Convenciones
- Las pantallas no consultan Supabase directamente si existe un hook de dominio.
- El acceso se controla dos veces: guardias `RequireRole` en `src/App.tsx` y políticas de base de datos.
- Sin texto literal: todo texto es `t('clave')` con entradas en `en.json` y `es.json`.
- `vite.config.ts` deduplica React (evita la pantalla en blanco "reading 'useEffect'").

## Sistema de diseño (marca XCI)
Los tokens están en `src/index.css` y `tailwind.config.ts`.
| Token | Valor | Uso |
|-------|-------|-----|
| `--background` | #F8FAFC | Fondo de página |
| `--card` | #FFFFFF | Tarjetas, menús |
| `--foreground` | #0F172A | Texto principal |
| `--muted-foreground` | #475569 | Texto secundario |
| `--primary` / `--ring` | Magenta eléctrico #D916CF | Botones, foco, barra de enlace activo |
| `--sidebar-background` | Azul marino #090D24 | Menú lateral |
| `success` / `warning` / `danger` | #059669 / #D97706 / #DC2626 | Utilidad, pendientes/sin visitar, stock negativo |
- Radio 0.5rem; utilidad `.tabular` para números; `.bg-gradient-brand` (marino → morado) en pantallas de acceso.
- Logo XCI: transparente `src/assets/xci-logo-transparent.png.asset.json`, mostrado por `BrandLogo` (menú, barra superior de ingreso); favicon `public/favicon.png`.
- Estructura: la barra superior de `AppLayout` muestra la ruta (Espacio de trabajo › página), `LanguageMenu` (ES/EN), notificaciones y menú de cuenta (perfil, configuración, cerrar sesión). Ingreso y Registro usan `AuthLayout` (encabezado con logo, formulario centrado, pie).
- Las tarjetas KPI del panel usan insignias de icono con color (esmeralda ingresos, magenta semanal, ámbar máquinas, violeta puntos, celeste ARPM, rojo desabasto); cada título de tarjeta del panel lleva un icono.
- El menú muestra un contador ámbar de tickets de mantenimiento pendientes.
- Los grupos del menú lateral se pliegan, el menú tiene una barra de desplazamiento fina y la tarjeta de perfil inferior abre el perfil y permite salir. Fuente: IBM Plex Sans (IBM Plex Mono para código).
