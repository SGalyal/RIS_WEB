```markdown
# Матрица требований

| Требование ЛР1 | Поле или сущность | Запрос | Критерий |
|---|---|---|---|
| Создать договор | `Contract`, `number`, `supplierId`, `customerId`, `employeeId`, `totalCost` | `POST /api/contracts` | 1 |
| Назначить исполнителя | `Contract.employeeId` | `PATCH /api/contracts/{id}/assignee` | 2 |
| Перевести договор в работу | `Contract.status` | `PATCH /api/contracts/{id}/status` | 3 |
| Создать заявку по договору | `Order`, `contractId`, `number`, `address`, `cost` | `POST /api/orders` | 1 |
| Перевести заявку в работу | `Order.status` | `PATCH /api/orders/{id}/status` | 3 |