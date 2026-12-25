namespace SKID2.Server.Dtos;

public record CreateContractRequest(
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