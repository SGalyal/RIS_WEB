**Название темы:** Система контроля исполнения договоров
**ФИО:** Галялтдинов Шамиль Ильдарович  
**Группа:** ТРИС-2-23  
**Стек:** NextJS + ASP.NET Core + MS SQL Server

## Запуск клиента (СКИД, Vue)

Нужен Node.js LTS.

```bash
cd frontend
npm install
npm run dev
Открыть http://localhost:5173
```

## Запуск сервера (СКИД, ASP.NET Core)
``` bash
cd backend
dotnet restore
dotnet run
Сервер запустится на localhost:5000
```

## API (ЛР8)

Базовый URL: http://localhost:5000

- `GET /api/contracts` — список (200, [] если пусто)
- `POST /api/contracts` — создание (201)
- `GET /api/contracts/{id}` — карточка (200/404)
- `PATCH /api/contracts/{id}/assignee` — назначить исполнителя
- `PATCH /api/contracts/{id}/status` — сменить статус (409, если в работу без исполнителя)
- `GET/POST/PATCH /api/orders` — заявки

Коллекция запросов: `docs/api-collection/contracts.postman_collection.json`.
Данные хранятся в MS SQL Server (в отличие от учебного ЛР8, где они в памяти).


## БД (ЛР9)

СУБД: PostgreSQL. Файлы: `db/schema.sql`, `db/seed.sql`, `db/queries.sql`.
Пароль БД — тот, что задали при установке, в файл не кладём.
Запуск: `createdb course_tickets`, затем `psql -d course_tickets -f db/schema.sql`, `seed.sql`, `queries.sql`.


## Вход и роли (ЛР11)

Аутентификация: JWT. Учебные учётки: manager/manager, deputy/deputy, employee/employee.
Токен передаётся в заголовке `Authorization: Bearer <token>`.
Матрица ролей: `docs/role-matrix.md`.


# Приёмочная проверка (ЛР12)

Стенд: Next.js `http://localhost:3000`, ASP.NET Core `http://localhost:5000`, MS SQL Server (`SQLEXPRESS2017`, БД `MyCompany`).

## Учебные логины

manager / manager  
deputy / deputy  
employee / employee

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



# СКИД

## Стек
Vue 3 (Vite), ASP.NET Core (.NET 10), PostgreSQL (или MS SQL Server — по согласованию).

## Подготовка
1. Создать БД.
2. `cd backend && dotnet ef database update`
3. Строка подключения — через `user-secrets` / `.env` (не коммитить).
4. `cd frontend && cp .env.example .env` → `VITE_API_BASE_URL=http://localhost:5000`, `VITE_USE_MOCK=false`.

## Запуск
```bash
cd backend && dotnet run          # http://localhost:5000/swagger
cd frontend && npm install && npm run dev   # http://localhost:5173