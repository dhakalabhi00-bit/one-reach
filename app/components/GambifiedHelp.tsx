import React from "react";
import MicroTaskFeed from "../components/MicroTaskFeed";
import Leaderboard from "../components/Leaderboard";

const GamifiedHelp: React.FC = () => {
  return (
    <div>
      <MicroTaskFeed />
      <Leaderboard />
    </div>
  );
};

export default GamifiedHelp;
