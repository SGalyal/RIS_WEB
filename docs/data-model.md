![Alt text](<Схема БД СКИД 3.PNG>)



| Термин курса | Термин моей темы |
|--------------|------------------|
| Order | заявка |
| Contract | договор |
| Employee | сотрудник отдела |

**Главный объект** (contract) содержит поля: `id`, `number`, `conclusionDate`, `endDate`, `type`, `status`, `supplierId`, `customerId`, `employeeId`, `totalCost`, `penaltyCost`, `resourceAmount`, `paymentTerms`, `description`, `priority`, `resourceId`, `cargoId`.

**Справочник** (order) содержит поля:  `id`, `number`, `address`, `startDate`, `endDate`, `cost`, `contractId`.

**У пользователя** (employee): `id`, `login`, `password`, `role`, `fullName`, `position`, `email`, `phone`, `birthDate`.

 **Supplier**, **Customer**, **Resource**, **Cargo**, **ContractType**, **Status**, **ContractPriority** — справочники.

 ## Ключи и связи

- `Contract.id` — PK; `Contract.number` — человеческий номер.
- `Contract.supplierId` — FK на `Supplier.id`.
- `Contract.customerId` — FK на `Customer.id`.
- `Contract.employeeId` — FK на `Employee.id`; при создании может быть пустым.
- `Order.contractId` — FK на `Contract.id`; один договор — много заявок.
- `Employee` создаёт договоры (1:N) и может быть назначен на много договоров (1:N).
- У нового договора исполнитель может отсутствовать.

## Проверка 3НФ
Order содержит внешний ключ contract_id, который является внешним ключом на поле id сущности contract. Название поставщика хранится в сущности `Supplier` один раз. `Contract` содержит внешний ключ `supplierId`. При переименовании поставщика меняется одна строка, поэтому текст названия не дублируется в договорах. Аналогично для `Customer`, `Resource`, `Cargo`, `ContractType`, `Status`, `ContractPriority`.






