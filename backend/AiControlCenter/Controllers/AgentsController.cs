using AiControlCenter.Data;
using AiControlCenter.Models;
using Microsoft.AspNetCore.Mvc;

namespace AiControlCenter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AgentsController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(store.Agents);

    [HttpGet("{id}")]
    public IActionResult Get(string id)
    {
        var agent = store.Agents.FirstOrDefault(a => a.Id == id);
        return agent is null ? NotFound() : Ok(agent);
    }

    [HttpPut("{id}")]
    public IActionResult Update(string id, [FromBody] Agent update)
    {
        var agent = store.Agents.FirstOrDefault(a => a.Id == id);
        if (agent is null) return NotFound();

        agent.Name = update.Name ?? agent.Name;
        agent.Role = update.Role ?? agent.Role;
        agent.Description = update.Description ?? agent.Description;
        agent.Status = update.Status;
        agent.LastActiveAt = DateTime.UtcNow;
        return Ok(agent);
    }

    [HttpPost("{id}/spawn")]
    public IActionResult Spawn(string id, [FromBody] SpawnRequest request)
    {
        var agent = store.Agents.FirstOrDefault(a => a.Id == id);
        if (agent is null) return NotFound();

        var task = new AgentTask
        {
            Title = request.Task,
            Description = request.Description ?? "",
            AssignedTo = id,
            CreatedBy = "main",
            Priority = request.Priority,
            State = TaskState.InProgress
        };

        store.Tasks.Add(task);
        agent.Status = AgentStatus.Running;
        agent.LastActiveAt = DateTime.UtcNow;

        return Ok(new { taskId = task.Id, agent = agent.Id, status = "spawned" });
    }
}

public record SpawnRequest(string Task, string? Description = null, TaskPriority Priority = TaskPriority.Medium);
