**Название темы:** Система контроля исполнения договоров
**ФИО:** Галялтдинов Шамиль Ильдарович  
**Группа:** ТРИС-2-23  
**Стек:** NextJS + ASP.NET Core + MS SQL Server

## Запуск клиента (СКИД, Next.js)

Нужен Node.js LTS.

```bash
cd frontend
npm install
npm run dev
Открыть http://localhost:3000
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

СУБД: MS SQL Server. Файлы: `db/schema.sql`, `db/seed.sql`, `db/queries.sql`.
Пароль пользователя БД — тот, что задали при установке, в файл не кладём.
Запуск: SSMS → Query Tool → выполнить schema.sql, затем seed.sql, затем queries.sql.


## Вход и роли (ЛР11)

Аутентификация: JWT. Учебные учётки: manager/manager, deputy/deputy, employee/employee.
Токен передаётся в заголовке `Authorization: Bearer <token>`.
Матрица ролей: `docs/role-matrix.md`.