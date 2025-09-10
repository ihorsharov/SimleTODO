using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddPooledDbContextFactory<TasksDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"), sql =>
        sql.EnableRetryOnFailure(5, TimeSpan.FromSeconds(5), null)));
// Add services to the container.

builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

builder.Services.AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>()
    .AddProjections()
    .AddFiltering()
    .AddSorting();

var app = builder.Build();

// Configure the HTTP request pipeline.

using (var scope = app.Services.CreateScope())
{
    var dbFactory = scope.ServiceProvider.GetRequiredService<IDbContextFactory<TasksDbContext>>();
    using var db = dbFactory.CreateDbContext();

    if (db.Database.GetMigrations().Any())
    {
        db.Database.Migrate();
    }
    else
    {
        db.Database.EnsureCreated();
    }

    if (!db.Tasks.Any())
    {
        db.Tasks.AddRange(
            new TaskModel { Title = "Test Task 1", Description = "First test task", Status = TaskModelStatus.Pending },
            new TaskModel { Title = "Test Task 2", Description = "Second test task", Status = TaskModelStatus.Completed }
        );
        db.SaveChanges();
    }
}

// app.UseHttpsRedirection();
app.UseCors();

app.MapGraphQL("/graphql");

app.Run();
