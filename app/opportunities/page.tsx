"use client";

import React, { useState } from "react";
import { opportunities } from "../data/opportunities";

const OpportunitiesPage: React.FC = () => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<typeof opportunities[0] | null>(null);

  if (opportunities.length === 0)
    return <p className="text-center mt-10">No opportunities found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Volunteer Opportunities</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {opportunities.map((opportunity) => (
          <div
            key={opportunity.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
            onClick={() => setSelectedOpportunity(opportunity)}
          >
            <h2 className="text-xl font-semibold">{opportunity.title}</h2>
            <p className="text-gray-600 mt-1">{opportunity.location}</p>
            <p className="text-gray-500 mt-1 text-sm">{opportunity.date}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {opportunity.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      
      {selectedOpportunity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedOpportunity(null)}
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2">{selectedOpportunity.title}</h2>
            <p className="text-gray-600 mb-1">{selectedOpportunity.location}</p>
            <p className="text-gray-500 mb-3 text-sm">{selectedOpportunity.date}</p>
            <p className="text-gray-800 mb-2">
              <strong>Skills Required:</strong> {selectedOpportunity.skills.join(", ")}
            </p>
            <p className="text-gray-800">
              <strong>Stipend:</strong> NPR {selectedOpportunity.stipend}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OpportunitiesPage;
