import React from "react";
import { HandHelping } from 'lucide-react';

const RequestHelpBanner: React.FC = () => {
  return (
    <div className="flex items-center justify-between bg-blue-900 text-white rounded-2xl p-6 shadow-lg">
      <div>
        <h1 className="text-3xl font-bold">Request Help</h1>
        <p className="text-gray-200 mt-1">Get assistance whenever you need it</p>
      </div>
      <HandHelping size={64} className="text-white" />
    </div>
  );
};

export default RequestHelpBanner;
