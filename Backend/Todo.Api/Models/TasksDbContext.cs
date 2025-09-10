using Microsoft.EntityFrameworkCore;

namespace Todo.Api.Models;

public class TasksDbContext(DbContextOptions<TasksDbContext> options) 
: DbContext(options)
{
    public DbSet<TaskModel> Tasks => Set<TaskModel>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TaskModel>(b =>
        {
            b.HasKey(t => t.Id);
            b.Property(t => t.Title).IsRequired().HasMaxLength(200);
            b.Property(t => t.Description).HasMaxLength(1000);
            b.Property(t => t.Status).HasConversion<string>().HasDefaultValue(TaskModelStatus.Pending);
        });

        base.OnModelCreating(modelBuilder);
    }
}
