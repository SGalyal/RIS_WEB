namespace SKID2.Server.Models
{
    public class Contract
    {
        public long Id { get; set; }
        public string Number { get; set; } = string.Empty;
        public DateTime? ConclusionDate { get; set; }
        public DateTime? EndDate { get; set; }

        public int Type { get; set; }
        public ContractType? ContractType { get; set; }

        public int Status { get; set; }
        public Status? ContractStatus { get; set; }

        public long SupplierId { get; set; }
        public Supplier? Supplier { get; set; }

        public long CustomerId { get; set; }
        public Customer? Customer { get; set; }

        public long EmployeeId { get; set; }
        public Employee? Employee { get; set; }

        public decimal TotalCost { get; set; }
        public decimal PenaltyCost { get; set; }
        public int ResourceAmount { get; set; }
        public string? PaymentTerms { get; set; }
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        public int Priority { get; set; }
        public ContractPriority? ContractPriority { get; set; }

        public int? ResourceId { get; set; }
        public Resource? Resource { get; set; }

        public int? CargoId { get; set; }
        public Cargo? Cargo { get; set; }

        public ICollection<Order> Orders { get; set; } = new List<Order>();
    }
}
