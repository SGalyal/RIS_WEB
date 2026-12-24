# ЛР11. Вход и доступ

- Способ входа: JWT (Bearer) в заголовке Authorization.
- Учебные учётки: manager/manager (manager), deputy/deputy (deputy), employee/employee (employee).
- POST /api/contracts без токена → 401.
- POST /api/contracts с токеном employee → 403.
- POST /api/orders с токеном employee по чужому договору → 403.
- Пароль в БД: хранится открытым текстом (учебный контур, см. примечание в role-matrix.md).
- XSS: в description вставлен `<script>alert(1)</script>` — в интерфейсе отображается как текст, alert не появляется (React/Next.js экранирует).
- Матрица ролей: docs/role-matrix.md.