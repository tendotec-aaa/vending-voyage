# 11 · Seguridad, limitaciones conocidas y hoja de ruta

[← Volver al README](../../README.es.md) · [English](../en/11-security-roadmap.md)

## Cómo se protegen los datos
- Supabase Auth para el inicio de sesión; cada tabla usa Row-Level Security más permisos.
- Las pantallas se protegen por rol (`RequireRole`) y el menú oculta lo que un rol no puede abrir.
- Los operadores nunca ven páginas financieras (valoración, cadena de suministro, análisis) ni de administración.
- Los contadores nunca ven gestión de usuarios ni seguridad.
- El envío de visitas se procesa en el servidor (función) con el token del usuario.

## Limitaciones conocidas
- El registro guarda nombres y apellidos en los metadatos de sesión, pero el trigger de perfil (`handle_new_user_profile`) solo copia email y estado activo.
- Puntos sin visitar existe solo en el panel del operador; aún no hay vista general para el Admin.
- `/routes/:id` (incluida la conciliación) solo exige sesión, no un rol.
- El botón "Ensamblar Mercadería" se ve para Operadores y Jefes de Bodega, pero `/warehouse/assembly/new` solo admite Admin y Contador, así que son redirigidos.

## Hoja de ruta
- Copiar Nombres / Apellidos a `user_profiles` mediante trigger.
- Tarjeta general de Puntos sin visitar en `/` para el Admin.
- Alinear el botón de ensamble con la guardia de ruta.
- Capturas de pantalla reales en el README.
