import React from "react";
import logo from "../assets/Group.png";

const Loader = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-black flex flex-col items-center justify-center z-50">
      
      <img src={logo} alt="logo" className="w-24 mb-4 animate-pulse" />

      <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

    </div>
  );
};

export default Loader;