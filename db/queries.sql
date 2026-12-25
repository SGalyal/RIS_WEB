-- 1) Фильтр и сортировка: договоры в статусе «В работе»
SELECT number, description, status, created_at
FROM contract
WHERE status = 2
ORDER BY created_at DESC;

-- 2) JOIN: договоры с названием поставщика (не только supplier_id)
SELECT c.number, c.description, s.name AS supplier_name, c.status
FROM contract AS c
JOIN supplier AS s ON s.id = c.supplier_id
ORDER BY c.created_at DESC;

-- 3) GROUP BY: количество договоров по статусам
SELECT st.name AS status_name, COUNT(*) AS cnt
FROM contract AS c
JOIN status AS st ON st.id = c.status
GROUP BY st.name
ORDER BY st.name;

-- 4) JOIN + фильтр: заявки по договорам исполнителя
SELECT o.number AS order_number, o.address, c.number AS contract_number, e.full_name AS executor
FROM orders AS o
JOIN contract AS c ON c.id = o.contract_id
JOIN employee AS e ON e.id = c.employee_id
ORDER BY o.start_date;