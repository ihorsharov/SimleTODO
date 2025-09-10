using Microsoft.EntityFrameworkCore;
using Todo.Api.Models;

namespace Todo.Api.Data;

public class Mutation
{
    [GraphQLName("createTask")]
    public async Task<TaskModel> CreateTask(
        string title,
        string? description,
        [Service] IDbContextFactory<TasksDbContext> dbFactory,
        CancellationToken ct)
    {
        await using var db = dbFactory.CreateDbContext();
        var task = new TaskModel { Title = title, Description = description };
        db.Tasks.Add(task);
        await db.SaveChangesAsync(ct);
        return task;
    }

    [GraphQLName("updateTaskStatus")]
    public async Task<TaskModel?> UpdateTaskStatus(
        string id,
        TaskModelStatus status,
        [Service] IDbContextFactory<TasksDbContext> dbFactory,
        CancellationToken ct)
    {
        await using var db = dbFactory.CreateDbContext();
        var task = await db.Tasks.FirstOrDefaultAsync(t => t.Id == id, ct);
        if (task is null) return null;
        task.Status = status;
        await db.SaveChangesAsync(ct);
        return task;
    }
}
