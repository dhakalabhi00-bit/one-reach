"use client";

import React, { useState } from "react";
import { microTasks, MicroTask } from "../data/microtasks";
import { Check, MapPin } from "lucide-react";

const MicroTaskFeed: React.FC = () => {
  const [tasks, setTasks] = useState<MicroTask[]>(microTasks);
  const [totalImpact, setTotalImpact] = useState<number>(0);

  const claimTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "in-progress", volunteer: "You" } : task
      )
    );
  };

  const completeTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "completed" } : task
      )
    );

    setTotalImpact((prev) => prev + 15);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2 text-gray-900">Micro-Tasks Near You</h2>
      <p className="text-gray-600 mb-6">Your total impact: <span className="font-semibold text-blue-600">{totalImpact} pts</span></p>

      <div className="grid md:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-6 rounded-3xl shadow-lg bg-white transition hover:shadow-2xl cursor-pointer ${
              task.status === "completed" ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold text-gray-800">{task.title}</h3>
              <span className="flex items-center gap-1 text-gray-500">
                <MapPin size={16} /> {task.location}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{task.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-blue-600 font-medium">{task.points} pts</span>
              {task.status === "open" && (
                <button
                  onClick={() => claimTask(task.id)}
                  className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition"
                >
                  Claim
                </button>
              )}
              {task.status === "in-progress" && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition flex items-center gap-2"
                >
                  <Check /> Complete
                </button>
              )}
              {task.status === "completed" && (
                <span className="text-gray-400 font-medium">Completed</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MicroTaskFeed;