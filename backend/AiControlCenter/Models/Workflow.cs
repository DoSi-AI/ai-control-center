namespace AiControlCenter.Models;

public class Workflow
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..8];
    public string Type { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string StartedBy { get; set; } = string.Empty;
    public WorkflowStatus Status { get; set; } = WorkflowStatus.Active;
    public int CurrentStep { get; set; } = 0;
    public List<WorkflowStep> Steps { get; set; } = new();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? CompletedAt { get; set; }
}

public class WorkflowStep
{
    public int Index { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Agent { get; set; } = string.Empty;
    public StepStatus Status { get; set; } = StepStatus.Pending;
    public string? Result { get; set; }
    public DateTime? CompletedAt { get; set; }
}

public enum WorkflowStatus { Active, Completed, Failed, Cancelled }
public enum StepStatus { Pending, InProgress, Completed, Failed, Skipped }
