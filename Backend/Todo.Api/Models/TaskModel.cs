namespace Todo.Api.Models;

public class TaskModel
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Title { get; set; } = default!;
    public string? Description { get; set; }
    public TaskModelStatus Status { get; set; } = TaskModelStatus.Pending;
}