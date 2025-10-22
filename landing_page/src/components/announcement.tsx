import React from "react";
import { PiStarFourFill } from "react-icons/pi";

function Announcement() {
  return (
    <div className="bg-[#0078D9] p-6 flex items-center text-white justify-center text-center gap-5">
      <PiStarFourFill size={25} className="hidden md:block" />
      <div className="max-w-5xl font-medium md:text-lg">
        Martzync makes it simple for sellers to focus on what matters most –
        growing their business.
      </div>
      <PiStarFourFill size={25} className="hidden md:block" />
    </div>
  );
}

export default Announcement;
