import React, { useState } from "react";
import {Globe,LogOut} from "lucide-react";
import logo from "../assets/Group.png";
import star from "../assets/star.png";
import user from "../assets/user.png";
import price from "../assets/price.png";
import billing from "../assets/billing.png";
import { NavLink, useLocation, useNavigate } from "react-router-dom";



const LoginNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation()
  const path = location.pathname;
  

  return (
    <div className="group ml-20">
      <div className="fixed top-0 left-0 h-screen w-20 hover:w-64
        bg-[#161616] text-white transition-all duration-300 
        flex flex-col z-50 ">

        <div className={`
          p-5 text-center text-xl font-bold 
          flex items-center justify-start group-hover:justify-center
          transition-all duration-300
        `}>
          <img 
            onClick={()=>navigate("/adminlogin")}
            src={logo}  
            alt="logo" 
            className="h-11 w-11 cursor-pointer"
          />
        </div>

        <ul className="flex-1">

          <li className="ml-5 mt-4">
            <NavLink
              to="/user"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all
              ${path === "/user" ? "bg-[#a3c721] text-black font-semibold" : "hover:bg-[#222]"}`}
            >
              <img src={user} alt="user" />

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                User
              </span>
            </NavLink>
          </li>

          <li className="ml-5 mt-5">
            <NavLink
              to="/promptlist"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all
              ${path === "/promptlist" ? "bg-[#a3c721] text-black font-semibold" : "hover:bg-[#222]"}`}
            >
              <img src={star} alt="star" />

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Prompts Library
              </span>
            </NavLink>
          </li>

          <li className="ml-5 mt-5">
            <NavLink
              to="/pricing"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all
              ${path === "/pricing" ? "bg-[#a3c721] text-black font-semibold" : "hover:bg-[#222]"}`}
            >
              <img src={price} alt="price" />

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Flexible Price
              </span>
            </NavLink>
          </li>

          <li className="ml-5 mt-5">
            <NavLink
              to="/billing"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all
              ${path === "/billing" ? "bg-[#a3c721] text-black font-semibold" : "hover:bg-[#222]"}`}
            >
              <img src={billing} alt="billing" />

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Billing History
              </span>
            </NavLink>
          </li>

          <li className="ml-5 mt-5">
            <NavLink
              to="/"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all
              ${path === "/" ? "bg-[#a3c721] text-black" : "hover:bg-[#222]"}`}
            >
              <div className="w-6 flex justify-center">
                <Globe size={20} />
              </div>

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Website
              </span>
            </NavLink>
          </li>

        </ul>

        <div className="mb-85 ml-5 mt-5">
            <NavLink
              to="/login"
              className={`flex items-center gap-4 px-3 py-2 rounded-full transition-all bg-[#a3c721] text-black
              ${path === "/login" ? "" : "hover:bg-[#a3c721]"}`}
            >
              <div className="w-6 flex justify-center">
                 <LogOut  size={20} />
              </div>
             

              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-semibold">
                Logout
              </span>
            </NavLink>
         
        </div>
      </div>
    </div>
  );
};



export default LoginNavbar;