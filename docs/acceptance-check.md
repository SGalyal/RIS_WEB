# Приёмочная проверка (ЛР12)

## Три критерия ЛР1

| Критерий | Шаг | Что ждали | Куда смотреть |
|---|---|---|---|
| 1. Создать договор | POST /api/contracts из UI | 201, id, number | UI /contracts, Network, SQL |
| 2. Назначить исполнителя | PATCH /api/contracts/{id}/assignee | 200, employeeId | UI, Network, SQL |
| 3. Перевести в работу | PATCH /api/contracts/{id}/status | 200, status=InProgress | UI, Network, SQL |

## Рестарт-тест
- id до рестарта: ____
- после рестарта GET по id: та же запись
- SQL: SELECT ... WHERE id = ____