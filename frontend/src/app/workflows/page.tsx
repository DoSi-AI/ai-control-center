"use client";
import { useEffect, useState } from "react";
import { api, Workflow } from "@/lib/api";

const statusLabels = ["Active", "Completed", "Failed", "Cancelled"];
const statusColors = ["text-blue-400", "text-green-400", "text-red-400", "text-gray-400"];
const stepColors = ["bg-gray-700", "bg-blue-500", "bg-green-500", "bg-red-500", "bg-gray-600"];

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);

  useEffect(() => { api.workflows.list().then(setWorkflows).catch(() => {}); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Workflows</h1>
      {workflows.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
          <p className="text-gray-500">No workflows yet. They are created when agents run multi-step tasks.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {workflows.map((wf) => (
            <div key={wf.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold">{wf.title}</h3>
                  <p className="text-xs text-gray-500">Type: {wf.type} | Started by: {wf.startedBy}</p>
                </div>
                <span className={`text-sm font-medium ${statusColors[wf.status]}`}>{statusLabels[wf.status]}</span>
              </div>
              <div className="flex gap-2">
                {wf.steps.map((step) => (
                  <div key={step.index} className={`flex-1 rounded-lg p-3 ${stepColors[step.status]} bg-opacity-20`}>
                    <p className="text-xs font-medium">{step.name}</p>
                    <p className="text-xs text-gray-500">{step.agent}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
