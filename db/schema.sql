-- Схема БД СКИД (PostgreSQL)
-- Учебное пересоздание: удаляем свои таблицы в правильном порядке
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS contract CASCADE;
DROP TABLE IF EXISTS cargo CASCADE;
DROP TABLE IF EXISTS resource CASCADE;
DROP TABLE IF EXISTS employee CASCADE;
DROP TABLE IF EXISTS customer CASCADE;
DROP TABLE IF EXISTS supplier CASCADE;
DROP TABLE IF EXISTS contract_priority CASCADE;
DROP TABLE IF EXISTS contract_type CASCADE;
DROP TABLE IF EXISTS status CASCADE;

CREATE TABLE status (
  id   integer PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE contract_type (
  id   integer PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE contract_priority (
  id     integer PRIMARY KEY,
  number integer NOT NULL,
  name   text NOT NULL
);

CREATE TABLE supplier (
  id              bigserial PRIMARY KEY,
  name            text NOT NULL,
  address         text NULL,
  fail_contracts  integer NOT NULL DEFAULT 0,
  total_contracts integer NOT NULL DEFAULT 0,
  active_contracts integer NOT NULL DEFAULT 0
);

CREATE TABLE customer (
  id      bigserial PRIMARY KEY,
  name    text NOT NULL,
  address text NULL
);

CREATE TABLE employee (
  id          bigserial PRIMARY KEY,
  full_name   text NOT NULL,
  position    text NOT NULL,
  login       text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  role        text NOT NULL CHECK (role IN ('admin','manager','deputy','employee')),
  email       text NULL,
  phone       text NULL,
  birth_date  date NULL,
  first_name  text NULL,
  last_name   text NULL,
  middle_name text NULL
);

CREATE TABLE resource (
  id          serial PRIMARY KEY,
  name        text NOT NULL,
  supplier_id bigint NOT NULL REFERENCES supplier(id)
);

CREATE TABLE cargo (
  id          serial PRIMARY KEY,
  resource_id integer NOT NULL REFERENCES resource(id),
  supplier_id bigint NOT NULL REFERENCES supplier(id),
  cost        numeric(18,2) NOT NULL
);

CREATE TABLE contract (
  id              bigserial PRIMARY KEY,
  number          text NOT NULL UNIQUE,
  conclusion_date date NULL,
  end_date        date NULL,
  type            integer NOT NULL REFERENCES contract_type(id),
  status          integer NOT NULL REFERENCES status(id)
                  CHECK (status IN (1,2,3,4,5,6)),
  supplier_id     bigint NOT NULL REFERENCES supplier(id),
  customer_id     bigint NOT NULL REFERENCES customer(id),
  employee_id     bigint NOT NULL REFERENCES employee(id),
  total_cost      numeric(18,2) NOT NULL DEFAULT 0,
  penalty_cost    numeric(18,2) NOT NULL DEFAULT 0,
  resource_amount integer NOT NULL DEFAULT 0,
  payment_terms   text NULL,
  description     text NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NULL,
  priority        integer NOT NULL REFERENCES contract_priority(id),
  resource_id     integer NULL REFERENCES resource(id),
  cargo_id        integer NULL REFERENCES cargo(id)
);

CREATE TABLE orders (
  id          bigserial PRIMARY KEY,
  number      text NOT NULL,
  address     text NOT NULL,
  start_date  date NULL,
  end_date    date NULL,
  cost        numeric(18,2) NOT NULL DEFAULT 0,
  contract_id bigint NOT NULL REFERENCES contract(id) ON DELETE CASCADE
);

-- Индексы: фильтр по статусу и по внешнему ключу справочника
CREATE INDEX contract_status_idx ON contract (status);
CREATE INDEX contract_supplier_idx ON contract (supplier_id);
CREATE INDEX contract_employee_idx ON contract (employee_id);
CREATE INDEX order_contract_idx ON orders (contract_id);