"use client";
import { useEffect, useState } from "react";
import { api, Message } from "@/lib/api";

const typeLabels = ["Info", "Warning", "Error", "Task", "Escalation"];
const typeColors = ["text-blue-400", "text-yellow-400", "text-red-400", "text-purple-400", "text-orange-400"];

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [form, setForm] = useState({ from: "", to: "", subject: "", body: "" });
  const [showCompose, setShowCompose] = useState(false);

  useEffect(() => { api.messages.list().then(setMessages).catch(() => {}); }, []);

  const send = async () => {
    await api.messages.send(form);
    setShowCompose(false);
    setForm({ from: "", to: "", subject: "", body: "" });
    api.messages.list().then(setMessages);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Messages</h1>
        <button onClick={() => setShowCompose(!showCompose)} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm transition-colors">
          + New Message
        </button>
      </div>

      {showCompose && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} placeholder="From (agent id)" className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
            <input value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} placeholder="To (agent id)" className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          </div>
          <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Message body..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          <button onClick={send} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm">Send</button>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
          <p className="text-gray-500">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map((msg) => (
            <div key={msg.id} className={`bg-gray-900 border rounded-xl p-4 ${msg.read ? "border-gray-800" : "border-blue-500/30"}`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{msg.subject}</p>
                  <p className="text-xs text-gray-500 mt-1">{msg.from} → {msg.to}</p>
                </div>
                <span className={`text-xs ${typeColors[msg.type]}`}>{typeLabels[msg.type]}</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">{msg.body}</p>
              <p className="text-xs text-gray-600 mt-2">{new Date(msg.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
