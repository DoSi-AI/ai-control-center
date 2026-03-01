using AiControlCenter.Data;
using AiControlCenter.Models;
using Microsoft.AspNetCore.Mvc;

namespace AiControlCenter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll([FromQuery] string? agent = null, [FromQuery] TaskState? state = null)
    {
        var query = store.Tasks.AsEnumerable();
        if (agent != null) query = query.Where(t => t.AssignedTo == agent);
        if (state != null) query = query.Where(t => t.State == state);
        return Ok(query.OrderByDescending(t => t.CreatedAt));
    }

    [HttpPost]
    public IActionResult Create([FromBody] AgentTask task)
    {
        task.Id = Guid.NewGuid().ToString("N")[..8];
        task.CreatedAt = DateTime.UtcNow;
        store.Tasks.Add(task);
        return CreatedAtAction(nameof(GetAll), task);
    }

    [HttpPatch("{id}")]
    public IActionResult Update(string id, [FromBody] TaskUpdate update)
    {
        var task = store.Tasks.FirstOrDefault(t => t.Id == id);
        if (task is null) return NotFound();

        if (update.State.HasValue) task.State = update.State.Value;
        if (update.Result != null) task.Result = update.Result;
        if (task.State is TaskState.Completed or TaskState.Failed)
            task.CompletedAt = DateTime.UtcNow;

        return Ok(task);
    }
}

public record TaskUpdate(TaskState? State = null, string? Result = null);
