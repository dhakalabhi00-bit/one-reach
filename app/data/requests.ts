// data/requests.ts
export interface Request {
  id: string;
  title: string;
  description: string;
  requester: string;
  location: string;
  status: "Pending" | "In Progress" | "Completed";
}

export const requests: Request[] = [
  {
    id: "1",
    title: "Grocery Delivery",
    description: "Need someone to pick up groceries from the local market.",
    requester: "Sita Sharma",
    location: "Kathmandu, Nepal",
    status: "Pending",
  },
  {
    id: "2",
    title: "Hospital Visit Assistance",
    description: "Need someone to accompany my father to the hospital.",
    requester: "Ram Thapa",
    location: "Lalitpur, Nepal",
    status: "In Progress",
  },
  {
    id: "3",
    title: "Medicine Pickup",
    description: "Need someone to collect prescribed medicines from pharmacy.",
    requester: "Anita Rai",
    location: "Bhaktapur, Nepal",
    status: "Pending",
  },
  {
    id: "4",
    title: "Physical Assistance",
    description: "Need help moving some heavy furniture at home.",
    requester: "Binod Gurung",
    location: "Pokhara, Nepal",
    status: "Completed",
  },
  {
    id: "5",
    title: "Mental Support Call",
    description: "Looking for a volunteer to chat and provide emotional support.",
    requester: "Mina Khatri",
    location: "Kathmandu, Nepal",
    status: "Pending",
  },
];
