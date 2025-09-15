using Microsoft.EntityFrameworkCore;
using BasketballScoreboardAPI.Models;

namespace BasketballScoreboardAPI.Data
{
    public class BasketballDbContext : DbContext
    {
        public BasketballDbContext(DbContextOptions<BasketballDbContext> options) : base(options)
        {
        }

        public DbSet<Partido> Partidos { get; set; }
        public DbSet<Falta> Faltas { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure Partido entity
            modelBuilder.Entity<Partido>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).ValueGeneratedOnAdd();
                entity.Property(e => e.EquipoLocal).IsRequired().HasMaxLength(50);
                entity.Property(e => e.EquipoVisitante).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Fecha).HasDefaultValueSql("GETDATE()");
            });

            // Configure Falta entity
            modelBuilder.Entity<Falta>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).ValueGeneratedOnAdd();
                entity.Property(e => e.Equipo).IsRequired().HasMaxLength(50);
                
                // Configure foreign key relationship
                entity.HasOne(f => f.Partido)
                      .WithMany(p => p.Faltas)
                      .HasForeignKey(f => f.PartidoId)
                      .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
