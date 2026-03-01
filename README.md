# AI Control Center

A full-stack AI agent management dashboard.

## Architecture

- **Backend**: .NET 8 Web API (`/backend/AiControlCenter`)
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS (`/frontend`)

## Agents

| Agent | Role | Description |
|-------|------|-------------|
| Main | CEO's Assistant | Orchestrator & project manager |
| DoSi | COO | Operations & coordination |
| Sajib | CTO | Engineering & implementation |
| Harun | CMO | Marketing & content |
| Sayma | CRO | Revenue & product |

## Getting Started

### Backend
```bash
cd backend/AiControlCenter
dotnet run
# API runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# UI runs on http://localhost:3000
```

## API Endpoints

### Agents
- `GET /api/agents` - List all agents
- `GET /api/agents/{id}` - Get agent details
- `PUT /api/agents/{id}` - Update agent
- `POST /api/agents/{id}/spawn` - Spawn agent task

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/{id}` - Update task status

### Messages
- `GET /api/messages` - List messages
- `POST /api/messages` - Send message between agents

### Workflows
- `GET /api/workflows` - List workflows
- `POST /api/workflows` - Create workflow
- `PATCH /api/workflows/{id}` - Advance workflow step
