using SKID2.Server.Models;
using SKID2.Server.Models.Enums;
using Microsoft.EntityFrameworkCore;

namespace SKID2.Server.Data
{
    public static class DbSeeder
    {
        public static async Task SeedAsync(AppDbContext db)
        {
            if (!await db.Statuses.AnyAsync())
            {
                db.Statuses.AddRange(
                    new Status { Name = "Новый" },
                    new Status { Name = "В работе" },
                    new Status { Name = "На согласовании" },
                    new Status { Name = "Ожидает оплаты" },
                    new Status { Name = "Завершён" },
                    new Status { Name = "Отменён" }
                );
            }

            if (!await db.ContractTypes.AnyAsync())
            {
                db.ContractTypes.AddRange(
                    new ContractType { Name = "Поставка" },
                    new ContractType { Name = "Услуги" },
                    new ContractType { Name = "Работы" }
                );
            }

            if (!await db.ContractPriorities.AnyAsync())
            {
                db.ContractPriorities.AddRange(
                    new ContractPriority { Number = 1, Name = "Низкий" },
                    new ContractPriority { Number = 2, Name = "Средний" },
                    new ContractPriority { Number = 3, Name = "Высокий" }
                );
            }

            await db.SaveChangesAsync();

            Supplier? supplier1 = null, supplier2 = null;
            Customer? customer1 = null, customer2 = null;

            if (!await db.Suppliers.AnyAsync())
            {
                supplier1 = new Supplier { Name = "ООО «ЭлектроСнаб»", Address = "г. Пермь, ул. Промышленная, 12" };
                supplier2 = new Supplier { Name = "АО «КамЭнергоКомплект»", Address = "г. Набережные Челны, пр. Автозаводский, 5" };
                db.Suppliers.AddRange(supplier1, supplier2);
            }
            else
            {
                var list = await db.Suppliers.OrderBy(s => s.Id).Take(2).ToListAsync();
                supplier1 = list.ElementAtOrDefault(0);
                supplier2 = list.ElementAtOrDefault(1) ?? supplier1;
            }

            if (!await db.Customers.AnyAsync())
            {
                customer1 = new Customer { Name = "Камские электрические сети", Address = "г. Набережные Челны, ул. Энергетиков, 1" };
                customer2 = new Customer { Name = "Филиал АО «Сетевая компания»", Address = "г. Казань, ул. Сетевая, 3" };
                db.Customers.AddRange(customer1, customer2);
            }
            else
            {
                var list = await db.Customers.OrderBy(c => c.Id).Take(2).ToListAsync();
                customer1 = list.ElementAtOrDefault(0);
                customer2 = list.ElementAtOrDefault(1) ?? customer1;
            }

            await db.SaveChangesAsync();

            Resource? resource1 = null, resource2 = null;
            if (!await db.Resources.AnyAsync() && supplier1 != null && supplier2 != null)
            {
                resource1 = new Resource { Name = "Трансформатор ТМГ-1000", Supplier = supplier1 };
                resource2 = new Resource { Name = "Кабель АПвПу 1×240", Supplier = supplier2 };
                db.Resources.AddRange(resource1, resource2);
            }
            else
            {
                var list = await db.Resources.OrderBy(r => r.Id).Take(2).ToListAsync();
                resource1 = list.ElementAtOrDefault(0);
                resource2 = list.ElementAtOrDefault(1) ?? resource1;
            }

            await db.SaveChangesAsync();

            Cargo? cargo1 = null, cargo2 = null;
            if (!await db.Cargos.AnyAsync() && resource1 != null && resource2 != null && supplier1 != null && supplier2 != null)
            {
                cargo1 = new Cargo { Resource = resource1, Supplier = supplier1, Cost = 350000m };
                cargo2 = new Cargo { Resource = resource2, Supplier = supplier2, Cost = 120000m };
                db.Cargos.AddRange(cargo1, cargo2);
            }
            else
            {
                var list = await db.Cargos.OrderBy(c => c.Id).Take(2).ToListAsync();
                cargo1 = list.ElementAtOrDefault(0);
                cargo2 = list.ElementAtOrDefault(1) ?? cargo1;
            }

            await db.SaveChangesAsync();

            Employee? empManager = null, empDeputy = null, empEmployee = null;
            if (!await db.Employees.AnyAsync())
            {
                var hasher = new PasswordHasher<Employee>();
                
                empManager = new Employee
                {
                    Login = "manager",
                    Password = hasher.HashPassword(new Employee(), "manager"),
                    Role = UserRole.Manager,
                    FullName = "Иванов Иван Иванович",
                    LastName = "Иванов",
                    FirstName = "Иван",
                    MiddleName = "Иванович",
                    Position = "Руководитель отдела МТС",
                    Email = "manager@skid.local",
                    Phone = "+7 900 000-00-01",
                    BirthDate = new DateTime(1980, 5, 15)
                };
                empDeputy = new Employee
                {
                    Login = "deputy",
                    Password = hasher.HashPassword(new Employee(), "deputy"),
                    Role = UserRole.Deputy,
                    FullName = "Петров Пётр Петрович",
                    LastName = "Петров",
                    FirstName = "Пётр",
                    MiddleName = "Петрович",
                    Position = "Заместитель руководителя",
                    Email = "deputy@skid.local",
                    Phone = "+7 900 000-00-02",
                    BirthDate = new DateTime(1985, 8, 20)
                };
                empEmployee = new Employee
                {
                    Login = "employee",
                    Password = hasher.HashPassword(new Employee(), "employee"),
                    Role = UserRole.Employee,
                    FullName = "Сидоров Сергей Сергеевич",
                    LastName = "Сидоров",
                    FirstName = "Сергей",
                    MiddleName = "Сергеевич",
                    Position = "Специалист",
                    Email = "employee@skid.local",
                    Phone = "+7 900 000-00-03",
                    BirthDate = new DateTime(1992, 3, 10)
                };
                db.Employees.AddRange(empManager, empDeputy, empEmployee);
            }
            else
            {
                empEmployee = await db.Employees.FirstOrDefaultAsync(e => e.Login == "employee");
                empManager = await db.Employees.FirstOrDefaultAsync(e => e.Login == "manager");
            }

            await db.SaveChangesAsync();

            if (!await db.Contracts.AnyAsync() && empEmployee != null && supplier1 != null && customer1 != null
                && resource1 != null && cargo1 != null)
            {
                var type = await db.ContractTypes.OrderBy(t => t.Id).FirstAsync();
                var priority = await db.ContractPriorities.OrderBy(p => p.Id).Skip(1).FirstAsync();
                var statusInProgress = await db.Statuses.OrderBy(s => s.Id).Skip(1).FirstAsync();

                db.Contracts.Add(new Contract
                {
                    Number = "Д-001",
                    ConclusionDate = new DateTime(2026, 1, 15),
                    EndDate = new DateTime(2026, 12, 31),
                    ContractType = type,
                    ContractStatus = statusInProgress,
                    Supplier = supplier1,
                    Customer = customer1,
                    Employee = empEmployee,
                    TotalCost = 470000m,
                    PenaltyCost = 0m,
                    ResourceAmount = 2,
                    PaymentTerms = "Постоплата 30 дней",
                    Description = "Поставка трансформаторов",
                    ContractPriority = priority,
                    Resource = resource1,
                    Cargo = cargo1,
                    CreatedAt = DateTime.UtcNow
                });
            }

            await db.SaveChangesAsync();

            var contract = await db.Contracts.OrderBy(c => c.Id).FirstOrDefaultAsync();
            if (contract != null && !await db.Orders.AnyAsync())
            {
                db.Orders.Add(new Order
                {
                    Number = "З-001",
                    Address = "г. Набережные Челны, ПС-110 кВ «Центральная»",
                    StartDate = new DateTime(2026, 3, 1),
                    EndDate = new DateTime(2026, 3, 15),
                    Cost = 350000m,
                    Contract = contract
                });
            }

            await db.SaveChangesAsync();
        }
    }
}
