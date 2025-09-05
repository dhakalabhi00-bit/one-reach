"use client";

import React from "react";
import { leaderboardUsers, LeaderboardUser } from "../data/leaderboard";
import { Star } from "lucide-react";

const Leaderboard: React.FC = () => {
  const sortedUsers = [...leaderboardUsers].sort((a, b) => b.totalPoints - a.totalPoints);

  return (
    <div className="max-w-5xl mx-auto p-6 mt-12">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">Leaderboard</h2>
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        {sortedUsers.map((user, idx) => (
          <div
            key={user.username}
            className={`flex items-center justify-between p-4 border-b last:border-b-0
              ${idx === 0 ? "bg-yellow-100 font-bold" : ""}
            `}
          >
            <div className="flex items-center gap-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                  {user.username[0]}
                </div>
              )}
              <span className="text-gray-800 font-medium">{user.username}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-500">{user.totalImpact} Impact</span>
              <span className="flex items-center gap-1 text-blue-600 font-semibold">
                <Star size={16} /> {user.totalPoints}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
