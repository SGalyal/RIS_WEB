# Отчёт по лабораторной работе № 7

| Поле | Значение |
|---|---|
| Дисциплина | Б1.В.ДЭ.01.02.02 · РИС и Web |
| Студент | Галялтдинов Ш. И. |
| Группа | ТРИС-2-23 |
| Дата | 03.11.2026 |
| № ЛР | 7 |
| Тема работы | Каркас Web API |
| Тема проекта | СКИД |

## 1. Цель
Поднять ASP.NET Core Web API на `http://localhost:5000`: Swagger, `/health`, `/info`, слои `Controllers/Services/Models/Data`, DI.

## 2. Что сделали
- `backend/` — ASP.NET Core Web API, `UseUrls("http://localhost:5000")`.
- Swagger/OpenAPI (если подключён) — `/swagger`.
- `/health` → `ok`; `/info` → имя приложения, среда, версия.
- Слои: `Controllers/`, `Data/`, `Models/`, `Services/` (при наличии).
- DI: `AddDbContext`, `AddAuthentication`, `AddAuthorization`, `AddCors`, `AddControllers`.
- `README.md` — команды `cd backend`, `dotnet restore`, `dotnet run`; порт 5000; `/health` — только liveness.

## 3. Доказательство успеха
| Что проверяли | Как | Результат |
|---|---|---|
| Запуск | `dotnet run` → `Now listening on: http://localhost:5000` | ок |
| `/health` | браузер/Postman → 200 `ok` | ок |
| `/info` | 200, имя/среда | ок |
| Swagger | `/swagger` (если подключён) | ок |

## 4. Доказательство ошибки / отказа
| Отказ | Ожидание | Факт |
|---|---|---|
| `/health` с телом заявки | не принимает | ок (только liveness) |
| Порт 5098 вместо 5000 | исправили `UseUrls` | ок |

## 5. Что осталось на следующую работу
- REST-эндпоинты договоров/заявок (ЛР8).
- Коды 201/400/404/409.

## 6. Запуск
```bash
cd backend
dotnet restore
dotnet run   # http://localhost:5000