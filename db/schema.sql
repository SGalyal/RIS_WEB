-- Схема БД СКИД (MS SQL Server)
IF OBJECT_ID('dbo.[order]', 'U') IS NOT NULL DROP TABLE dbo.[order];
IF OBJECT_ID('dbo.contract', 'U') IS NOT NULL DROP TABLE dbo.contract;
IF OBJECT_ID('dbo.cargo', 'U') IS NOT NULL DROP TABLE dbo.cargo;
IF OBJECT_ID('dbo.resource', 'U') IS NOT NULL DROP TABLE dbo.resource;
IF OBJECT_ID('dbo.employee', 'U') IS NOT NULL DROP TABLE dbo.employee;
IF OBJECT_ID('dbo.customer', 'U') IS NOT NULL DROP TABLE dbo.customer;
IF OBJECT_ID('dbo.supplier', 'U') IS NOT NULL DROP TABLE dbo.supplier;
IF OBJECT_ID('dbo.contract_priority', 'U') IS NOT NULL DROP TABLE dbo.contract_priority;
IF OBJECT_ID('dbo.contract_type', 'U') IS NOT NULL DROP TABLE dbo.contract_type;
IF OBJECT_ID('dbo.status', 'U') IS NOT NULL DROP TABLE dbo.status;
GO

CREATE TABLE dbo.status (
  id   int PRIMARY KEY,
  name nvarchar(50) NOT NULL
);

CREATE TABLE dbo.contract_type (
  id   int PRIMARY KEY,
  name nvarchar(100) NOT NULL
);

CREATE TABLE dbo.contract_priority (
  id     int PRIMARY KEY,
  number int NOT NULL,
  name   nvarchar(100) NOT NULL
);

CREATE TABLE dbo.supplier (
  id             bigint PRIMARY KEY IDENTITY(1,1),
  name           nvarchar(200) NOT NULL,
  address        nvarchar(300) NULL,
  fail_contracts int NOT NULL DEFAULT 0,
  total_contracts int NOT NULL DEFAULT 0,
  active_contracts int NOT NULL DEFAULT 0
);

CREATE TABLE dbo.customer (
  id      bigint PRIMARY KEY IDENTITY(1,1),
  name    nvarchar(200) NOT NULL,
  address nvarchar(300) NULL
);

CREATE TABLE dbo.employee (
  id          bigint PRIMARY KEY IDENTITY(1,1),
  full_name   nvarchar(200) NOT NULL,
  position    nvarchar(150) NOT NULL,
  login       nvarchar(100) NOT NULL UNIQUE,
  password    nvarchar(200) NOT NULL,
  role        nvarchar(50) NOT NULL CHECK (role IN ('admin','manager','deputy','employee')),
  email       nvarchar(200) NULL,
  phone       nvarchar(50) NULL,
  birth_date  date NULL,
  first_name  nvarchar(100) NULL,
  last_name   nvarchar(100) NULL,
  middle_name nvarchar(100) NULL
);

CREATE TABLE dbo.resource (
  id          int PRIMARY KEY IDENTITY(1,1),
  name        nvarchar(200) NOT NULL,
  supplier_id bigint NOT NULL REFERENCES dbo.supplier(id)
);

CREATE TABLE dbo.cargo (
  id          int PRIMARY KEY IDENTITY(1,1),
  resource_id int NOT NULL REFERENCES dbo.resource(id),
  supplier_id bigint NOT NULL REFERENCES dbo.supplier(id),
  cost        decimal(18,2) NOT NULL
);

CREATE TABLE dbo.contract (
  id               bigint PRIMARY KEY IDENTITY(1,1),
  number           nvarchar(10) NOT NULL UNIQUE,
  conclusion_date  date NULL,
  end_date         date NULL,
  type             int NOT NULL REFERENCES dbo.contract_type(id),
  status           int NOT NULL REFERENCES dbo.status(id)
                   CHECK (status IN (1,2,3,4,5,6)),
  supplier_id      bigint NOT NULL REFERENCES dbo.supplier(id),
  customer_id      bigint NOT NULL REFERENCES dbo.customer(id),
  employee_id      bigint NOT NULL REFERENCES dbo.employee(id),
  total_cost       decimal(18,2) NOT NULL DEFAULT 0,
  penalty_cost     decimal(18,2) NOT NULL DEFAULT 0,
  resource_amount  int NOT NULL DEFAULT 0,
  payment_terms    nvarchar(max) NULL,
  description      nvarchar(max) NULL,
  created_at       datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at       datetime2 NULL,
  priority         int NOT NULL REFERENCES dbo.contract_priority(id),
  resource_id      int NULL REFERENCES dbo.resource(id),
  cargo_id         int NULL REFERENCES dbo.cargo(id)
);

CREATE TABLE dbo.[order] (
  id          bigint PRIMARY KEY IDENTITY(1,1),
  number      nvarchar(50) NOT NULL,
  address     nvarchar(300) NOT NULL,
  start_date  date NULL,
  end_date    date NULL,
  cost        decimal(18,2) NOT NULL DEFAULT 0,
  contract_id bigint NOT NULL REFERENCES dbo.contract(id) ON DELETE CASCADE
);

-- Индексы: ускоряют фильтр по статусу и по внешнему ключу справочника
CREATE INDEX contract_status_idx ON dbo.contract(status);
CREATE INDEX contract_supplier_idx ON dbo.contract(supplier_id);
CREATE INDEX contract_employee_idx ON dbo.contract(employee_id);
CREATE INDEX order_contract_idx ON dbo.[order](contract_id);