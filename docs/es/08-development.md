# 08 · Desarrollo y despliegue

[← Volver al README](../../README.es.md) · [English](../en/08-development.md)

## Requisitos
Node.js 18+ y npm o bun.

## Instalación
```sh
git clone <url-del-repo> && cd <repo>
npm install          # o: bun install
npm run dev          # http://localhost:8080
```
Scripts: `dev`, `build`, `build:dev`, `lint`, `preview`.

## Variables de entorno (`.env`)
| Variable | Uso |
|----------|-----|
| `VITE_SUPABASE_URL` | URL del proyecto Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave pública (anon) |
| `VITE_SUPABASE_PROJECT_ID` | Identificador del proyecto |

## Supabase
La app usa un proyecto Supabase externo conectado en Lovable. Las migraciones (`supabase/migrations`) y funciones (`supabase/functions`) se aplican a ese proyecto.

## Publicación
Publique desde Lovable (botón Publicar). El código se sincroniza con GitHub automáticamente.

## Solución de problemas
| Síntoma | Causa / solución |
|---------|------------------|
| Pantalla en blanco, "Cannot read properties of null (reading 'useEffect')" | Dos copias de React. `vite.config.ts` tiene `resolve.dedupe` para React y `optimizeDeps.include` para React Query; no los quite. |
| `403 permission denied for table …` | Falta `GRANT` a `authenticated`. Agregue una migración con los permisos. |
| No aparecen usuarios en Asignación de Usuarios | Misma causa en `user_location_assignments` (corregido). Revise permisos y que sea Admin. |
