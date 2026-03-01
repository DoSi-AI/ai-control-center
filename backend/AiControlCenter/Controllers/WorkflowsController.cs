using AiControlCenter.Data;
using AiControlCenter.Models;
using Microsoft.AspNetCore.Mvc;

namespace AiControlCenter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WorkflowsController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(store.Workflows.OrderByDescending(w => w.CreatedAt));

    [HttpPost]
    public IActionResult Create([FromBody] Workflow workflow)
    {
        workflow.Id = Guid.NewGuid().ToString("N")[..8];
        workflow.CreatedAt = DateTime.UtcNow;
        store.Workflows.Add(workflow);
        return CreatedAtAction(nameof(GetAll), workflow);
    }

    [HttpPatch("{id}")]
    public IActionResult Advance(string id, [FromBody] StepUpdate update)
    {
        var workflow = store.Workflows.FirstOrDefault(w => w.Id == id);
        if (workflow is null) return NotFound();

        if (workflow.CurrentStep < workflow.Steps.Count)
        {
            var step = workflow.Steps[workflow.CurrentStep];
            step.Status = update.StepResult == "pass" ? StepStatus.Completed : StepStatus.Failed;
            step.Result = update.StepResult;
            step.CompletedAt = DateTime.UtcNow;

            if (step.Status == StepStatus.Completed && workflow.CurrentStep < workflow.Steps.Count - 1)
            {
                workflow.CurrentStep++;
                workflow.Steps[workflow.CurrentStep].Status = StepStatus.InProgress;
            }
            else if (step.Status == StepStatus.Completed)
            {
                workflow.Status = WorkflowStatus.Completed;
                workflow.CompletedAt = DateTime.UtcNow;
            }
            else
            {
                workflow.Status = WorkflowStatus.Failed;
            }
        }

        return Ok(workflow);
    }
}

public record StepUpdate(string StepResult);
