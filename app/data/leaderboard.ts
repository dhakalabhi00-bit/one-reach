export interface LeaderboardUser {
  username: string;
  totalPoints: number;
  totalImpact: number;
  avatar?: string; // optional profile picture
}

export const leaderboardUsers: LeaderboardUser[] = [
  {
    username: "Alice",
    totalPoints: 250,
    totalImpact: 80,
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    username: "Bob",
    totalPoints: 220,
    totalImpact: 75,
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    username: "Charlie",
    totalPoints: 200,
    totalImpact: 70,
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    username: "Dana",
    totalPoints: 180,
    totalImpact: 65,
    avatar: "https://i.pravatar.cc/150?img=8",
  },
  {
    username: "Eve",
    totalPoints: 160,
    totalImpact: 60,
    avatar: "https://i.pravatar.cc/150?img=15",
  },
];
