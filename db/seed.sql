INSERT INTO dbo.status (id, name) VALUES
(1,'Новый'),(2,'В работе'),(3,'На согласовании'),
(4,'Ожидает оплаты'),(5,'Завершён'),(6,'Отменён');

INSERT INTO dbo.contract_type (id, name) VALUES
(1,'Поставка'),(2,'Услуги'),(3,'Работы');

INSERT INTO dbo.contract_priority (id, number, name) VALUES
(1,1,'Низкий'),(2,2,'Средний'),(3,3,'Высокий');

INSERT INTO dbo.supplier (name, address) VALUES
('ООО «ЭлектроСнаб»','г. Пермь, ул. Промышленная, 12'),
('АО «КамЭнергоКомплект»','г. Набережные Челны, пр. Автозаводский, 5');

INSERT INTO dbo.customer (name, address) VALUES
('Камские электрические сети','г. Набережные Челны, ул. Энергетиков, 1'),
('Филиал АО «Сетевая компания»','г. Казань, ул. Сетевая, 3');

INSERT INTO dbo.employee (full_name, position, login, password, role) VALUES
('Иванов Иван Иванович','Руководитель отдела МТС','manager','manager','manager'),
('Петров Пётр Петрович','Заместитель руководителя','deputy','deputy','deputy'),
('Сидоров Сергей Сергеевич','Специалист','employee','employee','employee');

INSERT INTO dbo.resource (name, supplier_id) VALUES
('Трансформатор ТМГ-1000',1),
('Кабель АПвПу 1×240',2);

INSERT INTO dbo.cargo (resource_id, supplier_id, cost) VALUES
(1,1,350000),(2,2,120000);

INSERT INTO dbo.contract (number, conclusion_date, end_date, type, status, supplier_id, customer_id, employee_id, total_cost, penalty_cost, resource_amount, payment_terms, description, priority, resource_id, cargo_id)
VALUES
('Д-001','2026-01-15','2026-12-31',1,2,1,1,3,470000,0,2,'Постоплата 30 дней','Поставка трансформаторов',2,1,1),
('Д-002','2026-02-01','2026-06-30',1,1,2,2,3,120000,0,1,'Предоплата 50%','Поставка кабельной продукции',1,2,2),
('Д-003','2026-03-01','2026-09-01',1,3,1,1,3,300000,0,1,'Постоплата','На согласовании',1,1,1),
('Д-004','2026-04-01','2026-10-01',1,4,1,1,3,250000,0,1,'Оплата','Ожидает оплаты',2,1,1),
('Д-005','2026-05-01','2026-11-01',1,5,2,1,3,150000,0,1,'Оплата','Завершён',1,2,2),
('Д-006','2026-06-01','2026-12-01',1,6,1,1,3,100000,0,1,'—','Отменён',1,1,1);

INSERT INTO dbo.[order] (number, address, start_date, end_date, cost, contract_id) VALUES
('З-001','г. Набережные Челны, ПС-110 кВ «Центральная»','2026-03-01','2026-03-15',350000,1),
('З-002','г. Набережные Челны, РП-10 кВ «Восточная»','2026-02-10','2026-02-25',120000,2);