import React from "react";
import Link from "next/link";
import {
  List,
  Users,
  ShoppingCart,
  Home,
  MapPin,
  Briefcase,
  Heart,
  HandHeart,
} from "lucide-react";

const options = [
  {
    name: "Community Impact",
    icon: <Heart size={28} />,
    color: "bg-pink-500",
    path: "/social-feed",
  },
  {
    name: "My Requests",
    icon: <List size={28} />,
    color: "bg-purple-500",
    path: "/my-requests",
  },
  {
    name: "Find Volunteers",
    icon: <Users size={28} />,
    color: "bg-green-500",
    path: "/find-volunteers",
  },
  {
    name: "Shopping",
    icon: <ShoppingCart size={28} />,
    color: "bg-yellow-500",
    path: "/shopping",
  },
  {
    name: "Hospital",
    icon: <Home size={28} />,
    color: "bg-red-500",
    path: "/hospital",
  },
  {
    name: "Help Near Me",
    icon: <MapPin size={28} />,
    color: "bg-teal-500",
    path: "/help-near-me",
  },
  {
    name: "Opportunities",
    icon: <Briefcase size={28} />,
    color: "bg-orange-500",
    path: "/opportunities",
  },
  {
    name: "Donate",
    icon: <HandHeart size={28} />,
    color: "bg-indigo-500",
    path: "/donate",
  },
];

const HelpOptions: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {options.map((option) => (
        <Link key={option.name} href={option.path} passHref>
          <div
            className={`
              ${option.color} flex flex-col items-center justify-center p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer
            `}
          >
            {option.icon}
            <span className="mt-2 text-white font-semibold text-center">
              {option.name}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default HelpOptions;