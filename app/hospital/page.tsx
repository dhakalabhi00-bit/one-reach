import React from "react";
import { hospitals } from "../data/hospital";

const availabilityColors = {
  Open: "bg-green-100 text-green-800",
  Closed: "bg-red-100 text-red-800",
  Limited: "bg-yellow-100 text-yellow-800",
};

const typeColors: { [key: string]: string } = {
  General: "bg-blue-100 text-blue-800",
  Specialty: "bg-purple-100 text-purple-800",
  Clinic: "bg-pink-100 text-pink-800",
};

const HospitalPage: React.FC = () => {
  if (hospitals.length === 0)
    return <p className="text-center mt-10">No hospitals found.</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">Hospitals</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {hospitals.map((hospital) => (
          <div
            key={hospital.id}
            className={`${
              hospital.availability === "Open"
                ? "bg-green-50"
                : hospital.availability === "Closed"
                ? "bg-red-50"
                : "bg-yellow-50"
            } p-5 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer`}
          >
            <h2 className="text-xl font-semibold text-gray-900">{hospital.name}</h2>

            {/* Type Label */}
            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full font-medium text-sm ${
                typeColors[hospital.type] || "bg-gray-100 text-gray-800"
              }`}
            >
              {hospital.type}
            </span>

            <p className="text-gray-600 mt-3">Location: {hospital.location}</p>
            <p className="text-gray-600 mt-1">Capacity: {hospital.capacity} beds</p>

            {/* Availability */}
            <span
              className={`mt-3 inline-block px-3 py-1 rounded-full font-medium text-sm ${
                availabilityColors[hospital.availability]
              }`}
            >
              {hospital.availability}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HospitalPage;
