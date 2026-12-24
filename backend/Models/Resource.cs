using System.Diagnostics.Contracts;

namespace SKID2.Server.Models
{
    public class Resource
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public long SupplierId { get; set; }
        public Supplier? Supplier { get; set; }

        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
        public ICollection<Cargo> Cargos { get; set; } = new List<Cargo>();
    }
}
