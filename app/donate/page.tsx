"use client";

import React from "react";
import { donationOrgs, DonationOrg } from "../data/donation";
import { ExternalLink } from "lucide-react";

const Donate: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 mt-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        Donate
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {donationOrgs.map((org) => (
          <a
            key={org.id}
            href={org.website}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all cursor-pointer flex gap-4 items-center"
          >
            {org.image && (
              <img
                src={org.image}
                alt={org.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
            )}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800">{org.name}</h2>
              <p className="text-gray-500 mt-1">{org.description}</p>
              <span className="inline-flex items-center gap-1 mt-2 text-blue-600 font-medium">
                Visit Website <ExternalLink size={16} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Donate;
