namespace SKID2.Server.Models
{
    public class Customer
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Address {  get; set; } = string.Empty;
        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
    }
}
