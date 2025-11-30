"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import * as tf from "@tensorflow/tfjs";

export default function UserDashboard() {
  const [status, setStatus] = useState("idle"); // idle, working, stopped
  const [deviceKey, setDeviceKey] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [stats, setStats] = useState({ tasksCompleted: 0, totalTime: 0 });
  const isRunning = useRef(false);

  useEffect(() => {
    // Generate a random device key if not exists
    const key = "device-" + Math.random().toString(36).substr(2, 9);
    setDeviceKey(key);
    registerDevice(key);
  }, []);

  const addLog = (msg: string) => {
    setLogs((prev) => [new Date().toLocaleTimeString() + " - " + msg, ...prev].slice(0, 10));
  };

  const registerDevice = async (key: string) => {
    try {
      await axios.post("/api/agent/register", { deviceKey: key });
      addLog("Device registered: " + key);
    } catch (error) {
      addLog("Registration failed");
    }
  };

  const executeTask = async (task: any) => {
    if (!isRunning.current) return;

    setStatus("working");
    addLog(`Starting task ${task.taskId} (Size: ${task.size})`);

    const start = performance.now();

    // Matrix Multiplication
    const size = task.size;
    const a = tf.randomNormal([size, size]);
    const b = tf.randomNormal([size, size]);
    const c = tf.matMul(a, b);
    await c.data(); // Force sync
    
    // Cleanup tensors
    a.dispose();
    b.dispose();
    c.dispose();

    const end = performance.now();
    const duration = Math.round(end - start);

    addLog(`Task completed in ${duration}ms`);
    setStats(prev => ({
      tasksCompleted: prev.tasksCompleted + 1,
      totalTime: prev.totalTime + duration
    }));

    // Submit result
    try {
      await axios.post("/api/agent/result", {
        deviceKey,
        taskId: task.taskId,
        result: duration
      });
      setStatus("idle");
      pollForTask(); // Get next task immediately
    } catch (error) {
      addLog("Failed to submit result");
      setStatus("idle");
      setTimeout(pollForTask, 3000);
    }
  };

  const pollForTask = async () => {
    if (!isRunning.current) return;

    try {
      const res = await axios.post("/api/agent/task", { deviceKey });
      
      if (res.data.taskId) {
        await executeTask(res.data);
      } else {
        // No task, wait and retry
        setTimeout(pollForTask, 3000);
      }
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        addLog("Device not recognized. Re-registering...");
        await registerDevice(deviceKey);
        setTimeout(pollForTask, 1000);
      } else {
        console.error(error);
        setTimeout(pollForTask, 5000);
      }
    }
  };

  const toggleCompute = () => {
    if (isRunning.current) {
      isRunning.current = false;
      setStatus("stopped");
      addLog("Compute stopped by user");
    } else {
      isRunning.current = true;
      setStatus("idle");
      addLog("Compute started");
      pollForTask();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 font-sans flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Contributor Node
          </h1>
          <div className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 ${
            status === "working" ? "bg-green-900 text-green-400 animate-pulse" : 
            status === "stopped" ? "bg-red-900 text-red-400" : "bg-gray-800 text-gray-400"
          }`}>
            <div className={`w-3 h-3 rounded-full ${
              status === "working" ? "bg-green-400" : 
              status === "stopped" ? "bg-red-400" : "bg-gray-400"
            }`}></div>
            {status.toUpperCase()}
          </div>
        </div>

        {/* Main Control */}
        <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-800 mb-8 text-center">
          <div className="mb-8">
            <p className="text-gray-400 mb-2">Device ID</p>
            <code className="bg-black px-4 py-2 rounded-lg text-blue-400 font-mono">{deviceKey || "Registering..."}</code>
          </div>

          <button
            onClick={toggleCompute}
            className={`w-full py-4 rounded-xl text-xl font-bold transition transform hover:scale-105 ${
              isRunning.current
                ? "bg-red-600 hover:bg-red-500 shadow-red-900/50"
                : "bg-green-600 hover:bg-green-500 shadow-green-900/50"
            } shadow-lg`}
          >
            {isRunning.current ? "Stop Computing" : "Start Earning"}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-400 text-sm mb-1">Tasks Completed</h3>
            <p className="text-3xl font-bold text-white">{stats.tasksCompleted}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-400 text-sm mb-1">Total Compute Time</h3>
            <p className="text-3xl font-bold text-white">{(stats.totalTime / 1000).toFixed(2)}s</p>
          </div>
        </div>

        {/* Logs */}
        <div className="bg-black rounded-xl border border-gray-800 p-4 font-mono text-sm h-64 overflow-y-auto">
          {logs.map((log, i) => (
            <div key={i} className="mb-1 text-gray-400 border-b border-gray-900 pb-1 last:border-0">
              <span className="text-gray-600 mr-2">➜</span>
              {log}
            </div>
          ))}
          {logs.length === 0 && <div className="text-gray-700 italic">Waiting for activity...</div>}
        </div>
      </div>
    </div>
  );
}