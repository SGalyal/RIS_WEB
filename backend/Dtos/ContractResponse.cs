namespace SKID2.Server.Dtos;

public record ContractResponse(
    long Id,
    string Number,
    int Status,
    string? StatusName,
    long SupplierId,
    long CustomerId,
    long EmployeeId,
    decimal TotalCost);