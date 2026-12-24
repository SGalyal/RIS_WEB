using System.Diagnostics.Contracts;

namespace SKID2.Server.Models
{
    public class Cargo
    {
        public int Id { get; set; }
        public int ResourceId { get; set; }
        public Resource? Resource { get; set; }
        public long SupplierId { get; set; }
        public Supplier? Supplier { get; set; }
        public decimal Cost { get; set; }

        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
    }
}
