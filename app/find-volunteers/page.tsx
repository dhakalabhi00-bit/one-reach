"use client";

import React, { useState } from "react";
import { volunteers, Volunteer } from "../data/volunteers";

const FindVolunteersPage: React.FC = () => {
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);

  if (volunteers.length === 0)
    return <p className="text-center mt-10">No volunteers found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Find Volunteers</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {volunteers.map((volunteer) => (
          <div
            key={volunteer.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
            onClick={() => setSelectedVolunteer(volunteer)}
          >
            <h2 className="text-xl font-semibold">{volunteer.name}</h2>
            <p className="text-gray-600 mt-1">{volunteer.location}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {volunteer.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      
      {selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedVolunteer(null)}
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2">{selectedVolunteer.name}</h2>
            <p className="text-gray-600 mb-2">{selectedVolunteer.location}</p>
            <p className="text-gray-800 mb-2">
              <strong>Skills:</strong> {selectedVolunteer.skills.join(", ")}
            </p>
            <p className="text-gray-800">
              <strong>Phone:</strong> {selectedVolunteer.phone}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindVolunteersPage;
