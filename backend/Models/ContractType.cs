namespace SKID2.Server.Models
{
    public class ContractType
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public ICollection<Contract> Contracts { get; set; } = new List<Contract>();
    }
}
