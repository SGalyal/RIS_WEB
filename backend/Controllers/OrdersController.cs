using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SKID2.Server.Data;
using SKID2.Server.Models;
using SKID2.Server.Models.Enums;

namespace SKID2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _db;
        public OrdersController(AppDbContext db) => _db = db;

        public record OrderUpsertRequest(
            string Number,
            string Address,
            DateTime? StartDate,
            DateTime? EndDate,
            decimal Cost,
            long ContractId);

        private long CurrentUserId =>
            long.TryParse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out var id) ? id : 0;

        private string CurrentRole =>
            User.FindFirst(ClaimTypes.Role)?.Value ?? string.Empty;

        [HttpGet]
        public async Task<IActionResult> GetByContract([FromQuery] long contractId)
        {
            var contract = await _db.Contracts.FindAsync(contractId);
            if (contract is null) return NotFound();

            // Сотрудник видит только заявки по своим договорам
            if (CurrentRole == UserRole.Employee && contract.EmployeeId != CurrentUserId)
                return Forbid();

            var orders = await _db.Orders
                .Where(o => o.ContractId == contractId)
                .OrderBy(o => o.StartDate)
                .ToListAsync();

            return Ok(orders.Select(ToDto));
        }

        [HttpGet("{id:long}")]
        public async Task<IActionResult> GetById(long id)
        {
            var order = await _db.Orders
                .Include(o => o.Contract)
                .FirstOrDefaultAsync(o => o.Id == id);
            if (order is null) return NotFound();

            if (CurrentRole == UserRole.Employee && order.Contract!.EmployeeId != CurrentUserId)
                return Forbid();

            return Ok(ToDto(order));
        }

        [HttpPost]
        [Authorize(Roles = "employee")]
        public async Task<IActionResult> Create([FromBody] OrderUpsertRequest req)
        {
            var contract = await _db.Contracts.FindAsync(req.ContractId);
            if (contract is null) return NotFound(new { message = "Договор не найден" });
            if (contract.EmployeeId != CurrentUserId)
                return Forbid();

            var order = new Order
            {
                Number = req.Number,
                Address = req.Address,
                StartDate = req.StartDate ?? DateTime.UtcNow,
                EndDate = req.EndDate ?? DateTime.UtcNow,
                Cost = req.Cost,
                ContractId = req.ContractId
            };

            _db.Orders.Add(order);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = order.Id }, new { id = order.Id });
        }

        [HttpPut("{id:long}")]
        [Authorize(Roles = "employee")]
        public async Task<IActionResult> Update(long id, [FromBody] OrderUpsertRequest req)
        {
            var order = await _db.Orders.Include(o => o.Contract).FirstOrDefaultAsync(o => o.Id == id);
            if (order is null) return NotFound();
            if (order.Contract!.EmployeeId != CurrentUserId) return Forbid();

            order.Number = req.Number;
            order.Address = req.Address;
            order.StartDate = req.StartDate ?? order.StartDate;
            order.EndDate = req.EndDate ?? order.EndDate;
            order.Cost = req.Cost;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:long}")]
        [Authorize(Roles = "employee")]
        public async Task<IActionResult> Delete(long id)
        {
            var order = await _db.Orders.Include(o => o.Contract).FirstOrDefaultAsync(o => o.Id == id);
            if (order is null) return NotFound();
            if (order.Contract!.EmployeeId != CurrentUserId) return Forbid();

            _db.Orders.Remove(order);
            await _db.SaveChangesAsync();
            return NoContent();
        }

        private static object ToDto(Order o) => new
        {
            id = o.Id,
            number = o.Number,
            address = o.Address,
            startDate = o.StartDate,
            endDate = o.EndDate,
            cost = o.Cost,
            contractId = o.ContractId
        };
    }
}
