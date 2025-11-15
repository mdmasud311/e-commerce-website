import React from "react";
import { assets } from "../assets/assets";

const Navber = ({setToken}) => {
  return (
    <div className="flex items-center py-2 px-[4%] justify-between">
      <img src={assets.logo} alt="" className="w-47" />
      <button onClick={()=> setToken('')} className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-2xl text-xs sm:text-sm">
        Logout
      </button>
    </div>
  );
};

export default Navber;
