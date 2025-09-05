import React from "react";
import { requests } from "../data/requests";

const statusColors = {
  Pending: "bg-yellow-200 text-yellow-800",
  "In Progress": "bg-blue-200 text-blue-800",
  Completed: "bg-green-200 text-green-800",
};

const MyRequestsPage: React.FC = () => {
  if (requests.length === 0)
    return <p className="text-center mt-10">No requests found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My Requests</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {requests.map((req) => (
          <div
            key={req.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
          >
            <h2 className="text-xl font-semibold">{req.title}</h2>
            <p className="text-gray-600 mt-1">{req.description}</p>
            <p className="mt-2 text-gray-500 text-sm">Requester: {req.requester}</p>
            <p className="text-gray-500 text-sm">Location: {req.location}</p>
            <span
              className={`mt-3 inline-block px-3 py-1 rounded-full font-semibold text-sm ${
                statusColors[req.status]
              }`}
            >
              {req.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRequestsPage;
