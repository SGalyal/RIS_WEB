# API-контракт

Базовый URL: `http://localhost:5000/api`.

| Метод и путь | Тело | Успех | Возможная ошибка |
|---|---|---|---|
| `GET /api/contracts` | — | `200`, массив или `[]` | — |
| `GET /api/contracts/{id}` | — | `200`, объект | `404` |
| `POST /api/contracts` | `number`, `conclusionDate`, `endDate`, `type`, `status`, `supplierId`, `customerId`, `employeeId`, `totalCost`, `penaltyCost`, `resourceAmount`, `paymentTerms`, `description`, `priority`, `resourceId`, `cargoId` | `201`, `id`, `number`, `status` | `400` |
| `PATCH /api/contracts/{id}/assignee` | `employeeId` | `200` | `404` |
| `PATCH /api/contracts/{id}/status` | `status` | `200` | `404`, `409` |
| `GET /api/orders?contractId=` | — | `200`, массив или `[]` | `404` |
| `GET /api/orders/{id}` | — | `200`, объект | `404` |
| `POST /api/orders` | `number`, `address`, `startDate`, `endDate`, `cost`, `contractId` | `201`, `id`, `number` | `400` |
| `PATCH /api/orders/{id}/status` | `status` | `200` | `404`, `409` |

## Статусы

Только: `New`, `InProgress`, `Approve`, `Payment`, `Closed`, `Cancelled`.
Отмена — `Cancelled`, а не удаление строки. `DELETE` в контракте не используется.

## Примеры JSON

`POST /api/contracts`:

```json
{
  "number": "Д-003",
  "conclusionDate": "2026-04-01",
  "endDate": "2026-09-01",
  "type": 1,
  "status": 1,
  "supplierId": 1,
  "customerId": 1,
  "employeeId": 3,
  "totalCost": 500000,
  "penaltyCost": 0,
  "resourceAmount": 1,
  "paymentTerms": "Постоплата",
  "description": "Тестовый договор",
  "priority": 1,
  "resourceId": 1,
  "cargoId": 1
}