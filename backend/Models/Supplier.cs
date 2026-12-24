using System.Diagnostics.Contracts;

namespace SKID2.Server.Models
{
    public class Supplier
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public int FailContracts { get; set; }
        public int TotalContracts { get; set; }
        public int ActiveContracts { get; set; }

        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
        public ICollection<Cargo> Cargos { get; set; } = new List<Cargo>();
        public ICollection<Resource> Resources { get; set; } = new List<Resource>();
    }
}
