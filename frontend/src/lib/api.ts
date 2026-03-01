const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: number;
  createdAt: string;
  lastActiveAt: string | null;
}

export interface AgentTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  createdBy: string;
  priority: number;
  state: number;
  createdAt: string;
  completedAt: string | null;
  result: string | null;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  type: number;
  read: boolean;
  createdAt: string;
}

export interface Workflow {
  id: string;
  type: string;
  title: string;
  startedBy: string;
  status: number;
  currentStep: number;
  steps: { index: number; name: string; agent: string; status: number; result: string | null }[];
  createdAt: string;
}

export const api = {
  agents: {
    list: () => fetcher<Agent[]>('/api/agents'),
    get: (id: string) => fetcher<Agent>(`/api/agents/${id}`),
    spawn: (id: string, task: string) =>
      fetcher('/api/agents/' + id + '/spawn', { method: 'POST', body: JSON.stringify({ task }) }),
  },
  tasks: {
    list: (agent?: string) => fetcher<AgentTask[]>(`/api/tasks${agent ? `?agent=${agent}` : ''}`),
    create: (task: Partial<AgentTask>) =>
      fetcher<AgentTask>('/api/tasks', { method: 'POST', body: JSON.stringify(task) }),
  },
  messages: {
    list: (agent?: string) => fetcher<Message[]>(`/api/messages${agent ? `?agent=${agent}` : ''}`),
    send: (msg: Partial<Message>) =>
      fetcher<Message>('/api/messages', { method: 'POST', body: JSON.stringify(msg) }),
  },
  workflows: {
    list: () => fetcher<Workflow[]>('/api/workflows'),
    create: (wf: Partial<Workflow>) =>
      fetcher<Workflow>('/api/workflows', { method: 'POST', body: JSON.stringify(wf) }),
  },
};
