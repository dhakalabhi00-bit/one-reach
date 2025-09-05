export interface MicroTask {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  points: number;
  status: "open" | "in-progress" | "completed";
  volunteer?: string;
  timestamp: string;
}

export const microTasks: MicroTask[] = [
  {
    id: 1,
    title: "Carry groceries",
    description: "Help a differently-abled person carry groceries to their home.",
    category: "Shopping",
    location: "Kathmandu",
    points: 15,
    status: "open",
    timestamp: "2025-09-05T12:00:00Z",
  },
  {
    id: 2,
    title: "Hospital drop-off",
    description: "Take medical supplies to a local hospital.",
    category: "Health",
    location: "Pokhara",
    points: 15,
    status: "open",
    timestamp: "2025-09-05T12:30:00Z",
  },
];
