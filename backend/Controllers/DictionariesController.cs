using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SKID2.Server.Data;
using SKID2.Server.Models.Enums;

namespace SKID2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DictionariesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public DictionariesController(AppDbContext db) => _db = db;

        [HttpGet("statuses")]
        public async Task<IActionResult> Statuses() =>
            Ok(await _db.Statuses.OrderBy(x => x.Id).Select(x => new { x.Id, x.Name }).ToListAsync());

        [HttpGet("types")]
        public async Task<IActionResult> Types() =>
            Ok(await _db.ContractTypes.OrderBy(x => x.Id).Select(x => new { x.Id, x.Name }).ToListAsync());

        [HttpGet("priorities")]
        public async Task<IActionResult> Priorities() =>
            Ok(await _db.ContractPriorities.OrderBy(x => x.Id).Select(x => new { x.Id, x.Number, x.Name }).ToListAsync());

        [HttpGet("suppliers")]
        public async Task<IActionResult> Suppliers() =>
            Ok(await _db.Suppliers.OrderBy(x => x.Id).Select(x => new { x.Id, x.Name }).ToListAsync());

        [HttpGet("customers")]
        public async Task<IActionResult> Customers() =>
            Ok(await _db.Customers.OrderBy(x => x.Id).Select(x => new { x.Id, x.Name }).ToListAsync());

        [HttpGet("employees")]
        public async Task<IActionResult> Employees() =>
            Ok(await _db.Employees
                .Where(e => e.Role == UserRole.Employee)
                .OrderBy(e => e.Id)
                .Select(e => new { e.Id, e.FullName })
                .ToListAsync());

        [HttpGet("resources")]
        public async Task<IActionResult> Resources() =>
            Ok(await _db.Resources.OrderBy(x => x.Id).Select(x => new { x.Id, x.Name }).ToListAsync());

        [HttpGet("cargos")]
        public async Task<IActionResult> Cargos() =>
            Ok(await _db.Cargos.OrderBy(x => x.Id).Select(x => new { x.Id, x.Cost }).ToListAsync());
    }
}
