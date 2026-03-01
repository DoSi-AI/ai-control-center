using AiControlCenter.Models;

namespace AiControlCenter.Data;

public class InMemoryStore
{
    public List<Agent> Agents { get; } = new()
    {
        new() { Id = "main", Name = "Main", Role = "CEO's Assistant", Description = "Orchestrator & project manager", Status = AgentStatus.Running },
        new() { Id = "dosi", Name = "DoSi", Role = "COO", Description = "Operations & coordination" },
        new() { Id = "sajib", Name = "Sajib", Role = "CTO", Description = "Engineering & implementation" },
        new() { Id = "harun", Name = "Harun", Role = "CMO", Description = "Marketing & content" },
        new() { Id = "sayma", Name = "Sayma", Role = "CRO", Description = "Revenue & product" },
    };

    public List<AgentTask> Tasks { get; } = new();
    public List<Message> Messages { get; } = new();
    public List<Workflow> Workflows { get; } = new();
}
