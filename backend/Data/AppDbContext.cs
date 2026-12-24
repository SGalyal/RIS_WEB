using Microsoft.EntityFrameworkCore;
using SKID2.Server.Models;

namespace SKID2.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<ContractType> ContractTypes => Set<ContractType>();
        public DbSet<Status> Statuses => Set<Status>();
        public DbSet<Customer> Customers => Set<Customer>();
        public DbSet<Employee> Employees => Set<Employee>();
        public DbSet<Supplier> Suppliers => Set<Supplier>();
        public DbSet<Resource> Resources => Set<Resource>();
        public DbSet<Cargo> Cargos => Set<Cargo>();
        public DbSet<ContractPriority> ContractPriorities => Set<ContractPriority>();
        public DbSet<Contract> Contracts => Set<Contract>();
        public DbSet<Order> Orders => Set<Order>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<ContractType>(e =>
            {
                e.ToTable("contract_type");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(100);
            });

            modelBuilder.Entity<Status>(e =>
            {
                e.ToTable("status");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(50);
            });

            modelBuilder.Entity<Customer>(e =>
            {
                e.ToTable("customer");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(200);
                e.Property(x => x.Address).HasColumnName("address").HasMaxLength(300);
            });

            modelBuilder.Entity<Employee>(e =>
            {
                e.ToTable("employee");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.FullName).HasColumnName("full_name").HasMaxLength(200);
                e.Property(x => x.Position).HasColumnName("position").HasMaxLength(150);

                e.Property(x => x.Login).HasColumnName("login").HasMaxLength(100).IsRequired();
                e.Property(x => x.Password).HasColumnName("password").HasMaxLength(200).IsRequired();
                e.Property(x => x.Role).HasColumnName("role").HasMaxLength(50).IsRequired();

                e.Property(x => x.Email).HasColumnName("email").HasMaxLength(200);
                e.Property(x => x.Phone).HasColumnName("phone").HasMaxLength(50);
                e.Property(x => x.BirthDate).HasColumnName("birth_date").HasColumnType("date");
                e.Property(x => x.FirstName).HasColumnName("first_name").HasMaxLength(100);
                e.Property(x => x.LastName).HasColumnName("last_name").HasMaxLength(100);
                e.Property(x => x.MiddleName).HasColumnName("middle_name").HasMaxLength(100);

                e.HasIndex(x => x.Login).IsUnique();
            });

            modelBuilder.Entity<Supplier>(e =>
            {
                e.ToTable("supplier");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(200);
                e.Property(x => x.Address).HasColumnName("address").HasMaxLength(300);
                e.Property(x => x.FailContracts).HasColumnName("fail_contracts");
                e.Property(x => x.TotalContracts).HasColumnName("total_contracts");
                e.Property(x => x.ActiveContracts).HasColumnName("active_contracts");
            });

            modelBuilder.Entity<Resource>(e =>
            {
                e.ToTable("resource");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(200);
                e.Property(x => x.SupplierId).HasColumnName("supplier_id");
                e.HasOne(x => x.Supplier)
                 .WithMany(s => s.Resources)
                 .HasForeignKey(x => x.SupplierId)
                 .OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<Cargo>(e =>
            {
                e.ToTable("cargo");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.ResourceId).HasColumnName("resource_id");
                e.Property(x => x.SupplierId).HasColumnName("supplier_id");
                e.Property(x => x.Cost).HasColumnName("cost").HasColumnType("decimal(18,2)");

                e.HasOne(x => x.Resource)
                 .WithMany(r => r.Cargos)
                 .HasForeignKey(x => x.ResourceId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Supplier)
                 .WithMany(s => s.Cargos)
                 .HasForeignKey(x => x.SupplierId)
                 .OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<ContractPriority>(e =>
            {
                e.ToTable("contract_priority");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Number).HasColumnName("number");
                e.Property(x => x.Name).HasColumnName("name").HasMaxLength(100);
            });

            modelBuilder.Entity<Contract>(e =>
            {
                e.ToTable("contract");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Number).HasColumnName("number").HasMaxLength(10).IsRequired();
                e.Property(x => x.ConclusionDate).HasColumnName("conclusion_date").HasColumnType("date");
                e.Property(x => x.EndDate).HasColumnName("end_date").HasColumnType("date");
                e.Property(x => x.Type).HasColumnName("type");
                e.Property(x => x.Status).HasColumnName("status");
                e.Property(x => x.SupplierId).HasColumnName("supplier_id");
                e.Property(x => x.CustomerId).HasColumnName("customer_id");
                e.Property(x => x.EmployeeId).HasColumnName("employee_id");
                e.Property(x => x.TotalCost).HasColumnName("total_cost").HasColumnType("decimal(18,2)");
                e.Property(x => x.PenaltyCost).HasColumnName("penalty_cost").HasColumnType("decimal(18,2)");
                e.Property(x => x.ResourceAmount).HasColumnName("resource_amount");
                e.Property(x => x.PaymentTerms).HasColumnName("payment_terms");
                e.Property(x => x.Description).HasColumnName("description");
                e.Property(x => x.CreatedAt).HasColumnName("created_at");
                e.Property(x => x.UpdatedAt).HasColumnName("updated_at");
                e.Property(x => x.Priority).HasColumnName("priority");
                e.Property(x => x.ResourceId).HasColumnName("resource_id");
                e.Property(x => x.CargoId).HasColumnName("cargo_id");

                e.HasOne(x => x.ContractType)
                 .WithMany(t => t.Contracts)
                 .HasForeignKey(x => x.Type)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.ContractStatus)
                 .WithMany(s => s.Contracts)
                 .HasForeignKey(x => x.Status)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Supplier)
                 .WithMany(s => s.Contracts)
                 .HasForeignKey(x => x.SupplierId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Customer)
                 .WithMany(c => c.Contracts)
                 .HasForeignKey(x => x.CustomerId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Employee)
                 .WithMany(emp => emp.Contracts)
                 .HasForeignKey(x => x.EmployeeId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.ContractPriority)
                 .WithMany(p => p.Contracts)
                 .HasForeignKey(x => x.Priority)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Resource)
                 .WithMany(r => r.Contracts)
                 .HasForeignKey(x => x.ResourceId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(x => x.Cargo)
                 .WithMany(c => c.Contracts)
                 .HasForeignKey(x => x.CargoId)
                 .OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<Order>(e =>
            {
                e.ToTable("order");
                e.Property(x => x.Id).HasColumnName("id");
                e.Property(x => x.Number).HasColumnName("number").HasMaxLength(50);
                e.Property(x => x.Address).HasColumnName("address").HasMaxLength(300);
                e.Property(x => x.StartDate).HasColumnName("start_date").HasColumnType("date");
                e.Property(x => x.EndDate).HasColumnName("end_date").HasColumnType("date");
                e.Property(x => x.Cost).HasColumnName("cost").HasColumnType("decimal(18,2)");
                e.Property(x => x.ContractId).HasColumnName("contract_id");

                e.HasOne(x => x.Contract)
                 .WithMany(c => c.Orders)
                 .HasForeignKey(x => x.ContractId)
                 .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
