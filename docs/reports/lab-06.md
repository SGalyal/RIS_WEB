# Отчёт по лабораторной работе № 6

| Поле | Значение |
|---|---|
| Дисциплина | Б1.В.ДЭ.01.02.02 · РИС и Web |
| Студент | Галялтдинов Ш. И. |
| Группа | ТРИС-2-23 |
| Дата | 03.11.2026 |
| № ЛР | 6 |
| Тема работы | Клиент API и mock |
| Тема проекта | СКИД — контроль исполнения договоров отдела МТС КамЭС |

## 1. Цель
Отделить интерфейс от источника данных: список и форма вызывают функции API-модуля (`getTickets`, `createTicket`), показывают состояния `loading / empty / data / error`, различают 400 / 500 / отсутствие связи, блокируют повторную отправку, `.env` не в Git.

## 2. Что сделали
- `frontend/.env.example`: `VITE_API_BASE_URL=http://localhost:5000`, `VITE_USE_MOCK=true`; `.env` — локально, не в Git.
- `frontend/src/api/mockTickets.js` — mock с задержкой 500 мс: 200/201/400/500, серверные `id`, `number`, `status: 'New'`.
- `frontend/src/api/tickets.js` — `getTickets`, `createTicket`; `USE_MOCK`; реальная ветка — `fetch`.
- `frontend/src/pages/ContractList.vue` — четыре состояния: `loading`, `empty`, `data`, `error`.
- `frontend/src/pages/ContractNew.vue` — `createTicket`, `isSubmitting`, `:disabled`, три текста ошибок.
- `.gitignore` — `frontend/.env` исключён, `.env.example` в Git.

## 3. Доказательство успеха
| Что проверяли | Как | Результат |
|---|---|---|
| Список | `getTickets()` → mock 200, массив | ок |
| Создание | `createTicket()` → mock 201, `id`, `number`, `status: New` | ок |
| Состояния | loading / empty / data / error | ок |
| Блокировка | двойной клик → один POST | ок |
| `.env` | не в индексе Git | ок |

Текст ответа mock (пример):
```json
{ "ok": true, "status": 201, "data": { "id": 3, "number": "Д-003", "status": "New" } }