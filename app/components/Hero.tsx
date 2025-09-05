import React from "react";
import RequestHelp from "./RequestHelp";
import HelpOptions from "./HelpOptions";
import FindVolunteersPreview from "./FindVolunteersPreview";
import UserStats from "./UserStats";
import GambifiedHelp from "./GambifiedHelp";

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col items-center mx-8">
      <div className="mt-16 grid grid-cols-8">
        <div className="col-span-5">
          <UserStats />
          <RequestHelp />
          <HelpOptions />
          <FindVolunteersPreview />
        </div>
        <div className="col-span-3">
          <GambifiedHelp />
        </div>
      </div>
    </div>
  );
};

export default Hero;
