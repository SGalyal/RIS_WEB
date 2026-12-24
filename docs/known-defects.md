# Известные дефекты (ЛР12)

1. Пароли в БД хранятся в открытом виде (учебный контур); переход на `PasswordHasher` — в следующей итерации.
2. В API есть `DELETE /api/contracts/{id}` и `DELETE /api/orders/{id}`; в учебном курсе `DELETE` не используется (отмена — статус `Cancelled`).
3. Нет отдельных `PATCH /api/contracts/{id}/assignee` и `PATCH /api/contracts/{id}/status` — назначение и статус меняются через `PUT /api/contracts/{id}`.
4. Создание договора — в модалке на `/contracts`, отдельного маршрута `/contracts/new` нет.
5. Next.js предупреждает о `usePathname()` вне `<Suspense>` в `ProtectedLayout` (на работу не влияет).
6. CORS разрешён только для `http://localhost:3000`.
7. `db/schema.sql`, `db/seed.sql`, `db/queries.sql` в поставку не входят — используются миграции EF Core и `DbSeeder`.
8. Справочники (`supplier`, `customer`, `employee`, `resource`, `cargo`) заполняются сидером; UI для их редактирования нет.