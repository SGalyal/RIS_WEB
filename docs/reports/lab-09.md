# Отчёт по лабораторной работе № 9

| Поле | Значение |
|---|---|
| Дисциплина | Б1.В.ДЭ.01.02.02 · РИС и Web |
| Студент | Галялтдинов Ш. И. |
| Группа | ТРИС-2-23 |
| Дата | 17.11.2026 |
| № ЛР | 9 |
| Тема работы | PostgreSQL и SQL |
| Тема проекта | СКИД |

## 1. Цель
Описать схему БД (таблицы, связи, CHECK, индексы), заполнить учебными данными и выполнить запросы: фильтр, сортировка, JOIN, GROUP BY.

## 2. Что сделали
- `db/schema.sql` — таблицы `contract`, `orders`, `employee`, `supplier`, `customer`, `resource`, `cargo`, `contract_type`, `status`, `contract_priority`; PK, FK, CHECK на статус (1–6) и роль; индексы по `status`, `supplier_id`, `employee_id`, `contract_id`.
- `db/seed.sql` — 6 статусов, 2 пользователя, справочники, договоры, заявки.
- `db/queries.sql` — фильтр, сортировка, JOIN, GROUP BY.

## 3. Доказательство успеха
| Что проверяли | Как | Результат |
|---|---|---|
| schema.sql | psql/pgAdmin → выполнить | ок |
| seed.sql | psql/pgAdmin → выполнить | ок |
| JOIN | запрос с `supplier.name` | ок |
| GROUP BY | количество по статусам | ок |
| CHECK | вставка статуса вне 1–6 | отказ |

## 4. Доказательство ошибки / отказа
| Отказ | Ожидание | Факт |
|---|---|---|
| Статус `Done` | CHECK отклоняет | отказ |
| Дублирование названия справочника | только FK | ок |

## 5. Что осталось на следующую работу
- EF Core и миграции (ЛР10).
- Рестарт-тест (ЛР10).

## 6. Запуск
```bash
createdb course_tickets
psql -d course_tickets -f db/schema.sql
psql -d course_tickets -f db/seed.sql
psql -d course_tickets -f db/queries.sql