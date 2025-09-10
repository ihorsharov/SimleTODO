using Microsoft.EntityFrameworkCore;
using Todo.Api.Models;
using HotChocolate;

namespace Todo.Api.Data;

public class Query
{
    [GraphQLName("getAllTasks")]
    [UseProjection]
    [UseSorting]
    [UseFiltering]
    public IQueryable<TaskModel> GetAllTasks([Service] IDbContextFactory<TasksDbContext> dbFactory)
    {
        var ctx = dbFactory.CreateDbContext();
        return ctx.Tasks.AsNoTracking();
    }
}