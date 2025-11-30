"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function CompanyDashboard() {
  const [tasks, setTasks] = useState([]);
  const [size, setSize] = useState(500);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("/api/company/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(fetchTasks, 2000); // Poll every 2s
    return () => clearInterval(interval);
  }, []);

  const submitTask = async () => {
    setLoading(true);
    try {
      await axios.post("/api/company/task", { size });
      fetchTasks();
    } catch (error) {
      console.error("Error submitting task:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Company Dashboard
        </h1>
        <p className="text-gray-400 mb-8">Submit compute tasks to the decentralized network.</p>

        {/* Task Submission */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 mb-8">
          <h2 className="text-xl font-semibold mb-4">New Compute Task</h2>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm text-gray-400 mb-1">Matrix Size</label>
              <input
                type="number"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <button
              onClick={submitTask}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Task"}
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Task History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="pb-3">Task ID</th>
                  <th className="pb-3">Size</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Assigned To</th>
                  <th className="pb-3">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {tasks.map((task: any) => (
                  <tr key={task.taskId} className="group hover:bg-gray-750 transition">
                    <td className="py-3 font-mono text-sm text-gray-300">{task.taskId}</td>
                    <td className="py-3">{task.size}x{task.size}</td>
                    <td className="py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          task.status === "completed"
                            ? "bg-green-900 text-green-300"
                            : task.status === "assigned"
                            ? "bg-yellow-900 text-yellow-300"
                            : "bg-gray-700 text-gray-300"
                        }`}
                      >
                        {task.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400 text-sm">
                      {task.assignedTo ? task.assignedTo.slice(0, 8) + "..." : "-"}
                    </td>
                    <td className="py-3 text-gray-300">
                      {task.duration ? `${task.duration}ms` : "-"}
                    </td>
                  </tr>
                ))}
                {tasks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      No tasks submitted yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}