// Data/ApplicationDbContext.cs
using fitness_planner.Models;
using FitnessPlanner.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace fitness_planner.Data
{
    public class ApplicationDbContext : IdentityDbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Meal> Meals { get; set; }
        public DbSet<Workout> Workouts { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Configure decimal precision for Meal properties
            builder.Entity<Meal>(entity =>
            {
                entity.Property(m => m.Protein)
                    .HasPrecision(6, 2); // 6 total digits, 2 decimal places (e.g., 9999.99)

                entity.Property(m => m.Carbs)
                    .HasPrecision(6, 2);

                entity.Property(m => m.Fat)
                    .HasPrecision(6, 2);
            });

            // You can add other configurations here if needed
        }
    }
}