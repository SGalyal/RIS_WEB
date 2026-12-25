using Microsoft.EntityFrameworkCore;
using SKID2.Server.Data;
using SKID2.Server.Models;

namespace SKID2.Server.Services;

public class ContractService
{
    private readonly AppDbContext _db;
    public ContractService(AppDbContext db) => _db = db;

    public async Task<List<Contract>> GetAllAsync() =>
        await _db.Contracts.ToListAsync();

    public async Task<Contract?> GetByIdAsync(long id) =>
        await _db.Contracts.FindAsync(id);

    public async Task<Contract> CreateAsync(Contract contract)
    {
        _db.Contracts.Add(contract);
        await _db.SaveChangesAsync();
        return contract;
    }
}