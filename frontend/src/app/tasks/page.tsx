"use client";
import { useEffect, useState } from "react";
import { api, AgentTask } from "@/lib/api";

const stateLabels = ["Pending", "In Progress", "Completed", "Failed", "Cancelled"];
const stateColors = ["bg-yellow-500/20 text-yellow-400", "bg-blue-500/20 text-blue-400", "bg-green-500/20 text-green-400", "bg-red-500/20 text-red-400", "bg-gray-500/20 text-gray-400"];
const priorityLabels = ["Low", "Medium", "High", "Critical"];

export default function TasksPage() {
  const [tasks, setTasks] = useState<AgentTask[]>([]);

  useEffect(() => { api.tasks.list().then(setTasks).catch(() => {}); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Tasks</h1>
      {tasks.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
          <p className="text-gray-500">No tasks yet. Spawn one from the Agents page.</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="text-left p-4 text-sm text-gray-400">Task</th>
                <th className="text-left p-4 text-sm text-gray-400">Agent</th>
                <th className="text-left p-4 text-sm text-gray-400">Priority</th>
                <th className="text-left p-4 text-sm text-gray-400">Status</th>
                <th className="text-left p-4 text-sm text-gray-400">Created</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-t border-gray-800 hover:bg-gray-800/30">
                  <td className="p-4">
                    <p className="font-medium">{task.title}</p>
                    {task.description && <p className="text-xs text-gray-500 mt-1">{task.description}</p>}
                  </td>
                  <td className="p-4 text-sm">{task.assignedTo}</td>
                  <td className="p-4 text-sm">{priorityLabels[task.priority]}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${stateColors[task.state]}`}>
                      {stateLabels[task.state]}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{new Date(task.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
