# Предзащита (ЛР13)

## Три критерия ЛР1 (один id)

id = ____, number = ____

| Критерий | Дано | Когда | Тогда | Факт |
|---|---|---|---|---|
| Создать | принимающий вошёл | заполнил форму | POST 201, статус New | ок |
| Назначить | запись New | выбрал исполнителя | assignee сохранён | ок |
| В работу | вошёл назначенный | выбрал InProgress | статус изменён | ок |

## Где смотреть
- UI: /contracts (или /new)
- Network: POST /api/contracts → 201; PATCH /api/contracts/{id}/status → 200
- SQL: SELECT id, number, status, assignee_user_id FROM contract WHERE id = ____;

## Рестарт
- Ctrl+C → dotnet run → GET /api/contracts/{id} → та же запись.