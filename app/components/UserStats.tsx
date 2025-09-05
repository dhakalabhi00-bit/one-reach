import React from "react";
import Link from "next/link";
import { userStats } from "../data/userstats";
import { Heart, Star, Award } from "lucide-react";

const UserStats: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto mb-4 p-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
      
      {/* Stats Cards */}
      <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
        {/* Points Card */}
        <div className="flex items-center gap-4 bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-default">
          <Star size={32} className="text-yellow-400" />
          <div>
            <p className="text-white text-sm uppercase font-medium">Your Scores</p>
            <p className="text-white text-2xl font-bold">{userStats.totalPoints}</p>
          </div>
        </div>

        {/* Impact Card */}
        <div className="flex items-center gap-4 bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-default">
          <Award size={32} className="text-green-400" />
          <div>
            <p className="text-white text-sm uppercase font-medium">Impact</p>
            <p className="text-white text-2xl font-bold">{userStats.totalImpact}</p>
          </div>
        </div>
      </div>

      {/* Button to Community Impact */}
      <Link
        href="/social-feed"
        className="mt-4 md:mt-0 inline-flex items-center gap-3 bg-white/25 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/40 transition-all duration-300 font-semibold"
      >
        <Heart size={22} className="text-pink-500" />
        Go to Community Impact
      </Link>
    </div>
  );
};

export default UserStats;
