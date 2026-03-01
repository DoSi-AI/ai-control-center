"use client";
import { useEffect, useState } from "react";
import { api, Agent, AgentTask, Message } from "@/lib/api";

const statusLabels = ["Idle", "Running", "Error", "Offline"];
const statusColors = ["bg-gray-500", "bg-green-500", "bg-red-500", "bg-gray-700"];

export default function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<AgentTask[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api.agents.list(), api.tasks.list(), api.messages.list()])
      .then(([a, t, m]) => { setAgents(a); setTasks(t); setMessages(m); })
      .catch(() => setError("Backend not reachable. Start the .NET API first."));
  }, []);

  const activeTasks = tasks.filter((t) => t.state === 1).length;
  const unreadMessages = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your AI agent team</p>
      </div>

      {error && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 p-4 rounded-lg">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Agents", value: agents.length, icon: "🤖" },
          { label: "Active Tasks", value: activeTasks, icon: "⚡" },
          { label: "Total Tasks", value: tasks.length, icon: "📋" },
          { label: "Unread Messages", value: unreadMessages, icon: "💬" },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Agent Status */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Agent Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2.5 h-2.5 rounded-full ${statusColors[agent.status]}`} />
                <span className="font-semibold">{agent.name}</span>
              </div>
              <p className="text-xs text-gray-500">{agent.role}</p>
              <p className="text-xs text-gray-600 mt-1">{statusLabels[agent.status]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-600 text-sm">No tasks yet</p>
        ) : (
          <div className="space-y-2">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex justify-between items-center bg-gray-800/30 p-3 rounded-lg">
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-xs text-gray-500">Assigned to: {task.assignedTo}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-gray-700">{["Pending", "In Progress", "Completed", "Failed", "Cancelled"][task.state]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
