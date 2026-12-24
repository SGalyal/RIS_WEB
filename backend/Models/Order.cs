using System.Diagnostics.Contracts;

namespace SKID2.Server.Models
{
    public class Order
    {
        public long Id { get; set; }
        public string Number { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public decimal Cost { get; set; }

        public long ContractId { get; set; }
        public Contract? Contract { get; set; }
    }
}
