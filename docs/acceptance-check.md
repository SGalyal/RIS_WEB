# Приёмочная проверка (ЛР12)

Стенд: Next.js `http://localhost:3000`, ASP.NET Core `http://localhost:5000`, MS SQL Server (`SQLEXPRESS2017`, БД `MyCompany`).

## Сценарий

1. Войти как `manager` (или `deputy`).
2. Открыть `/contracts`, нажать «+ Добавить договор», создать договор. Записать `id` и `number`.
3. Назначить исполнителя (`employee`, Сидоров).
4. Войти как `employee/employee`.
5. Открыть `/contracts`, перейти в договор, создать заявку. Записать `id` заявки.
6. Проверить один и тот же `id` в UI, Network и SQL.
7. Остановить API (`Ctrl+C`), запустить снова, `GET` по `id` — запись на месте.

## Три критерия ЛР1

| Критерий | Шаг | Что ждали | Куда смотреть |
|---|---|---|---|
| 1. Создать договор | POST `/api/contracts` из модалки | 201, `id`, `number` | UI `/contracts`, Network (Response), SQL `SELECT * FROM dbo.contract WHERE id = ...` |
| 2. Назначить исполнителя | Выбор `employee` в форме / `PATCH /api/contracts/{id}/assignee` | 200, `employeeId` | UI карточка договора, Network, SQL `SELECT employee_id FROM dbo.contract WHERE id = ...` |
| 3. Перевести в работу | `PATCH /api/contracts/{id}/status` (или смена статуса в форме) | 200, `status = 2` | UI бейдж статуса, Network, SQL `SELECT status FROM dbo.contract WHERE id = ...` |

## Рестарт-тест

- До рестарта: `id = ____`, `number = ____`.
- После `Ctrl+C` и `dotnet run`: `GET /api/contracts/{id}` возвращает ту же запись.
- SQL: `SELECT id, number, description, status FROM dbo.contract WHERE id = ____;` — строка на месте.