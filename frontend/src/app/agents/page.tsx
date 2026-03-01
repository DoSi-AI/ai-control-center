"use client";
import { useEffect, useState } from "react";
import { api, Agent } from "@/lib/api";

const statusLabels = ["Idle", "Running", "Error", "Offline"];
const statusColors = ["text-gray-400", "text-green-400", "text-red-400", "text-gray-600"];
const roleIcons: Record<string, string> = { main: "👑", dosi: "⚙️", sajib: "💻", harun: "📢", sayma: "💰" };

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [spawnAgent, setSpawnAgent] = useState<string | null>(null);
  const [taskInput, setTaskInput] = useState("");

  useEffect(() => { api.agents.list().then(setAgents).catch(() => {}); }, []);

  const handleSpawn = async () => {
    if (!spawnAgent || !taskInput) return;
    await api.agents.spawn(spawnAgent, taskInput);
    setSpawnAgent(null);
    setTaskInput("");
    api.agents.list().then(setAgents);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Agents</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{roleIcons[agent.id] || "🤖"}</span>
                <div>
                  <h3 className="font-bold text-lg">{agent.name}</h3>
                  <p className="text-sm text-gray-500">{agent.role}</p>
                </div>
              </div>
              <span className={`text-xs font-medium ${statusColors[agent.status]}`}>
                ● {statusLabels[agent.status]}
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-4">{agent.description}</p>
            <div className="flex gap-2">
              <button
                onClick={() => setSpawnAgent(agent.id)}
                className="text-xs bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors"
              >
                Spawn Task
              </button>
            </div>
          </div>
        ))}
      </div>

      {spawnAgent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-full max-w-md">
            <h3 className="font-bold mb-4">Spawn task for {spawnAgent}</h3>
            <input
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Task description..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 mb-4"
            />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setSpawnAgent(null)} className="px-4 py-2 text-sm text-gray-400 hover:text-white">Cancel</button>
              <button onClick={handleSpawn} className="px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700">Spawn</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
