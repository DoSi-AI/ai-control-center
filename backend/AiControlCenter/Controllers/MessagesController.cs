using AiControlCenter.Data;
using AiControlCenter.Models;
using Microsoft.AspNetCore.Mvc;

namespace AiControlCenter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MessagesController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll([FromQuery] string? agent = null)
    {
        var query = store.Messages.AsEnumerable();
        if (agent != null) query = query.Where(m => m.To == agent || m.From == agent);
        return Ok(query.OrderByDescending(m => m.CreatedAt));
    }

    [HttpPost]
    public IActionResult Create([FromBody] Message message)
    {
        message.Id = Guid.NewGuid().ToString("N")[..8];
        message.CreatedAt = DateTime.UtcNow;
        store.Messages.Add(message);
        return CreatedAtAction(nameof(GetAll), message);
    }

    [HttpPatch("{id}/read")]
    public IActionResult MarkRead(string id)
    {
        var msg = store.Messages.FirstOrDefault(m => m.Id == id);
        if (msg is null) return NotFound();
        msg.Read = true;
        return Ok(msg);
    }
}
