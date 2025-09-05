import React from "react";
import Link from "next/link";
import { volunteers } from "../data/volunteers";

const FindVolunteersPreview: React.FC = () => {
  const previewVolunteers = volunteers.slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto p-6 mt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Find Volunteers</h2>
        <Link
          href="/find-volunteers"
          className="text-white bg-blue-600 px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          View All
        </Link>
      </div>

      {/* Volunteer Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {previewVolunteers.map((vol) => (
          <div
            key={vol.id}
            className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <h3 className="text-xl font-semibold text-gray-800">{vol.name}</h3>
            <p className="text-gray-500 mt-1">{vol.location}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {vol.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindVolunteersPreview;
