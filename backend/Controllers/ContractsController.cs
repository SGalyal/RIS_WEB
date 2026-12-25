using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SKID2.Server.Data;
using SKID2.Server.Models;

namespace SKID2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ContractsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ContractsController(AppDbContext db) => _db = db;

        public record AssigneeRequest(long EmployeeId);
        public record StatusRequest(int Status);

        public record ContractUpsertRequest(
            string Number,
            DateTime? ConclusionDate,
            DateTime? EndDate,
            int Type,
            int Status,
            long SupplierId,
            long CustomerId,
            long EmployeeId,
            decimal TotalCost,
            decimal PenaltyCost,
            int ResourceAmount,
            string? PaymentTerms,
            string? Description,
            int Priority,
            int? ResourceId,
            int? CargoId);

        [HttpGet]
        public async Task<IActionResult> GetAll(
            [FromQuery] int? status,
            [FromQuery] string? search,
            [FromQuery] long? supplierId,
            [FromQuery] long? employeeId,
            [FromQuery] int? priority)
        {
            var q = _db.Contracts
                .Include(c => c.ContractStatus)
                .Include(c => c.ContractType)
                .Include(c => c.Supplier)
                .Include(c => c.Customer)
                .Include(c => c.Employee)
                .Include(c => c.ContractPriority)
                .AsQueryable();

            if (status.HasValue) q = q.Where(c => c.Status == status.Value);
            if (supplierId.HasValue) q = q.Where(c => c.SupplierId == supplierId.Value);
            if (employeeId.HasValue) q = q.Where(c => c.EmployeeId == employeeId.Value);
            if (priority.HasValue) q = q.Where(c => c.Priority == priority.Value);

            if (!string.IsNullOrWhiteSpace(search))
                q = q.Where(c =>
                    c.Number.Contains(search) ||
                    (c.Supplier != null && c.Supplier.Name.Contains(search)) ||
                    (c.Description != null && c.Description.Contains(search)) ||
                    (c.Employee != null && c.Employee.FullName.Contains(search)));

            var list = await q.OrderBy(c => c.EndDate).ToListAsync();
            return Ok(list.Select(c => ToDto(c)));
        }

        [HttpGet("{id:long}")]
        public async Task<IActionResult> GetById(long id)
        {
            var c = await _db.Contracts
                .Include(x => x.ContractStatus)
                .Include(x => x.ContractType)
                .Include(x => x.Supplier)
                .Include(x => x.Customer)
                .Include(x => x.Employee)
                .Include(x => x.ContractPriority)
                .Include(x => x.Orders)
                .FirstOrDefaultAsync(x => x.Id == id);

            return c is null ? NotFound() : Ok(ToDto(c, includeDetails: true));
        }

        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        {
            var all = await _db.Contracts.ToListAsync();
            var now = DateTime.UtcNow;

            return Ok(new
            {
                total = all.Count,
                active = all.Count(c => c.Status is 1 or 2 or 3 or 4),
                overdue = all.Count(c => c.EndDate.HasValue && c.EndDate < now
                                        && c.Status != 5 && c.Status != 6),
                totalCost = all.Sum(c => c.TotalCost),
                byStatus = Enumerable.Range(1, 6).Select(id => new
                {
                    status = id,
                    count = all.Count(c => c.Status == id)
                })
            });
        }

        [HttpPost]
        [Authorize(Roles = "manager,deputy")]
        public async Task<IActionResult> Create([FromBody] ContractUpsertRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Number) || req.Number.Trim().Length < 2 || req.Number.Trim().Length > 50)
              return BadRequest(new { message = "Номер: от 2 до 50 символов" });

            if (!string.IsNullOrWhiteSpace(req.Description) &&
                (req.Description.Trim().Length < 10 || req.Description.Trim().Length > 500))
                return BadRequest(new { message = "Описание: от 10 до 500 символов" });

            var contract = new Contract
            {
                Number = req.Number,
                ConclusionDate = req.ConclusionDate,
                EndDate = req.EndDate,
                Type = req.Type,
                Status = req.Status,
                SupplierId = req.SupplierId,
                CustomerId = req.CustomerId,
                EmployeeId = req.EmployeeId,
                TotalCost = req.TotalCost,
                PenaltyCost = req.PenaltyCost,
                ResourceAmount = req.ResourceAmount,
                PaymentTerms = req.PaymentTerms,
                Description = req.Description,
                Priority = req.Priority,
                ResourceId = req.ResourceId,
                CargoId = req.CargoId,
                CreatedAt = DateTime.UtcNow
            };

            _db.Contracts.Add(contract);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = contract.Id }, new { id = contract.Id });
        }

        [HttpPut("{id:long}")]
        [Authorize(Roles = "manager,deputy")]
        public async Task<IActionResult> Update(long id, [FromBody] ContractUpsertRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Number) || req.Number.Trim().Length < 2 || req.Number.Trim().Length > 50)
              return BadRequest(new { message = "Номер: от 2 до 50 символов" });

            if (!string.IsNullOrWhiteSpace(req.Description) &&
                (req.Description.Trim().Length < 10 || req.Description.Trim().Length > 500))
                return BadRequest(new { message = "Описание: от 10 до 500 символов" });

            var contract = await _db.Contracts.FindAsync(id);
            if (contract is null) return NotFound();

            contract.Number = req.Number;
            contract.ConclusionDate = req.ConclusionDate;
            contract.EndDate = req.EndDate;
            contract.Type = req.Type;
            contract.Status = req.Status;
            contract.SupplierId = req.SupplierId;
            contract.CustomerId = req.CustomerId;
            contract.EmployeeId = req.EmployeeId;
            contract.TotalCost = req.TotalCost;
            contract.PenaltyCost = req.PenaltyCost;
            contract.ResourceAmount = req.ResourceAmount;
            contract.PaymentTerms = req.PaymentTerms;
            contract.Description = req.Description;
            contract.Priority = req.Priority;
            contract.ResourceId = req.ResourceId;
            contract.CargoId = req.CargoId;
            contract.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpPatch("{id:long}/assignee")]
        [Authorize(Roles = "manager,deputy")]
        public async Task<IActionResult> AssignEmployee(long id, [FromBody] AssigneeRequest req)
        {
            var contract = await _db.Contracts.FindAsync(id);
            if (contract is null) return NotFound();

            var employee = await _db.Employees.FindAsync(req.EmployeeId);
            if (employee is null) return BadRequest(new { message = "Сотрудник не найден" });

            contract.EmployeeId = req.EmployeeId;
            contract.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return Ok(new { id = contract.Id, employeeId = contract.EmployeeId });
        }

        [HttpPatch("{id:long}/status")]
        [Authorize(Roles = "manager,deputy")]
        public async Task<IActionResult> ChangeStatus(long id, [FromBody] StatusRequest req)
        {
            var contract = await _db.Contracts.FindAsync(id);
            if (contract is null) return NotFound();

            if (req.Status == 2 && contract.EmployeeId == 0)
                return Conflict(new { message = "Нельзя перевести в работу без исполнителя" });

            if (req.Status < 1 || req.Status > 6)
                return BadRequest(new { message = "Недопустимый статус" });

            contract.Status = req.Status;
            contract.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return Ok(new { id = contract.Id, status = contract.Status });
        }

        private static object ToDto(Contract c, bool includeDetails = false) => new
        {
            id = c.Id,
            number = c.Number,
            conclusionDate = c.ConclusionDate,
            endDate = c.EndDate,
            status = c.Status,
            statusName = c.ContractStatus?.Name,
            supplierId = c.SupplierId,
            supplier = c.Supplier?.Name,
            customerId = c.CustomerId,
            customer = c.Customer?.Name,
            employeeId = c.EmployeeId,
            employee = c.Employee?.FullName,
            employeePosition = c.Employee?.Position,
            totalCost = c.TotalCost,
            penaltyCost = c.PenaltyCost,
            resourceAmount = c.ResourceAmount,
            paymentTerms = c.PaymentTerms,
            description = c.Description,
            priority = c.Priority,
            priorityName = c.ContractPriority?.Name,
            type = c.Type,
            typeName = c.ContractType?.Name,
            resourceId = c.ResourceId,
            cargoId = c.CargoId,
            createdAt = c.CreatedAt,
            orders = includeDetails
                ? c.Orders.Select(o => new
                {
                    id = o.Id,
                    number = o.Number,
                    address = o.Address,
                    startDate = o.StartDate,
                    endDate = o.EndDate,
                    cost = o.Cost
                })
                : null
        };
    }
}
