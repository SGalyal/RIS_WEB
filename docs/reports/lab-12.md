# ЛР12. Сквозная сборка

## Стенд
- Frontend: Next.js, `http://localhost:3000`.
- Backend: ASP.NET Core, `http://localhost:5000`.
- БД: MS SQL Server, `HOME-PC\SQLEXPRESS2017`, `MyCompany`.

## Сценарий
1. Вход `manager/manager`.
2. Создан договор `Д-____`, `id = ____`.
3. Назначен исполнитель — `employee` (Сидоров).
4. Вход `employee/employee`, создана заявка `id = ____`.
5. Один `id` виден в UI, Network (POST 201) и SQL.
6. После рестарта API запись сохранилась.

## Доказательства
- Network: `POST /api/contracts` → 201, в Response `id`.
- SQL: `SELECT id, number, description, status FROM dbo.contract WHERE id = ____;`
- Рестарт: `GET /api/contracts/____` → 200, та же запись.

## README
Команды запуска, порты, учебные логины, проверочный сценарий — в корневом `README.md`.

## Известные дефекты
См. `docs/known-defects.md`.