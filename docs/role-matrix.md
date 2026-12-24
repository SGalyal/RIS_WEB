# Матрица ролей (ЛР11)

Аутентификация: JWT (Bearer). Учебные учётки (в README): manager/manager, deputy/deputy, employee/employee.

| Действие | manager | deputy | employee | admin | гость |
|---|---|---|---|---|---|
| POST /api/contracts | да | да | 403 | да | 401 |
| PUT /api/contracts/{id} | да | да | 403 | да | 401 |
| DELETE /api/contracts/{id} | да | да | 403 | да | 401 |
| PATCH /api/contracts/{id}/assignee | да | да | 403 | да | 401 |
| PATCH /api/contracts/{id}/status | да | да | 403 | да | 401 |
| POST /api/orders (свой договор) | — | — | да | — | 401 |
| PATCH /api/orders/{id}/status (свой договор) | — | — | да | — | 401 |
| GET /api/contracts | да | да | да (свои) | да | 401 |
| GET /api/orders?contractId= | да | да | да (свой договор) | да | 401 |

Примечание: пароли в БД пока хранятся в открытом виде (учебный контур); переход на hash — в следующей итерации.