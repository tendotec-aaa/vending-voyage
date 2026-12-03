# Mantenimiento y notificaciones

[← Volver al README](../../../README.es.md) · [English](../../en/03-features/maintenance.md)

- **Tickets** (`/maintenance`, todos): creados a mano o desde reportes de visita. Estado: `pending` → `in_progress` → `completed`. Prioridad: baja, media, alta, urgente.
- Los operadores ven los tickets abiertos de sus ubicaciones en Pendientes.
- **Notificaciones** (`/notifications`): se guardan en `system_notifications` (tipos alerta, operación, sistema) y se envían a un usuario o a todo un rol (`create_user_notification`, `create_role_notification`).
