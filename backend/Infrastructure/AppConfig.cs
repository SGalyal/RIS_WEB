namespace SKID2.Server.Infrastructure
{
    public class AppConfig
    {
        public Database Database { get; set; } = new Database();
        public System System { get; set; } = new System();
    }

    public class Database
    {
        public string? ConnectionString { get; set; }
    }

    public class System
    {
        public string? SystemName { get; set; }
    }
}
