-- 1) Фильтр и сортировка: договоры в статусе «В работе»
SELECT number, description, status, created_at
FROM dbo.contract
WHERE status = 2
ORDER BY created_at DESC;

-- 2) JOIN: договоры с названием поставщика (не только supplier_id)
SELECT c.number, c.description, s.name AS supplier_name, c.status
FROM dbo.contract AS c
JOIN dbo.supplier AS s ON s.id = c.supplier_id
ORDER BY c.created_at DESC;

-- 3) GROUP BY: количество договоров по статусам
SELECT st.name AS status_name, COUNT(*) AS cnt
FROM dbo.contract AS c
JOIN dbo.status AS st ON st.id = c.status
GROUP BY st.name
ORDER BY st.name;

-- 4) JOIN + фильтр: заявки по договорам исполнителя (роль «руководитель/заместитель»)
SELECT o.number AS order_number, o.address, c.number AS contract_number, e.full_name AS executor
FROM dbo.[order] AS o
JOIN dbo.contract AS c ON c.id = o.contract_id
JOIN dbo.employee AS e ON e.id = c.employee_id
ORDER BY o.start_date;