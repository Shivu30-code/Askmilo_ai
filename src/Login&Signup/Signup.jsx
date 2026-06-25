import React, { useState } from 'react'
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Eye, EyeOff, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import loginImg from "../assets/login.png";
import logo from "../assets/Group.png";
import Line from "../assets/line.png";
import axios from "axios";

const Signup = () => {
    const navigate = useNavigate();  //ye react router ka hook hai jo page ko redirect karne me use hota hai
    const [showPassword, setShowPassword] = useState(false); //password show/hide ka kaam karta hai
    const [role, setRole] = useState("");
    const [form, setForm] = useState({
      fname:"",
      lname:"",
      email: "",
      password: "",
      confirmPassword: "",
    });
    
    const [errors, setErrors] = useState({});
    
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value }); //input change hote hi form update hoga
    };
    
    const validate = () => {
      let newErrors = {};
    
      if (!form.fname) {
        newErrors.fname = "First Name is required";
      }
      if (!form.lname) {
        newErrors.lname = "Last Name is required";
      }
      if (!form.email) {
        newErrors.email = "Email is required";
      }
    
      if (!form.password) {
        newErrors.password = "Password is required";
      } else if (form.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }

      if (!form.confirmPassword) {
        newErrors.confirmPassword = "Confirm Password is required";
      } else if (form.confirmPassword !== form.password) {
        newErrors.confirmPassword = "Passwords does not match";
      }
    
      return newErrors;
    };
    
    const handleSubmit = async (e) => { // Form submit hone par chalega.
      e.preventDefault();  // page reload nahi hoga

      const validationErrors = validate();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length === 0) {
        try {

          const res = await axios.post(
            "http://localhost:5000/api/auth/signup",
            {
              firstName: form.fname,
              lastName: form.lname,
              email: form.email,
              password: form.password,
              role: role
            }
          );

          // alert(res.data.message); 

          if (res.data.message === "Signup Successful") {
            navigate("/login");
          }

        } catch (error) {
          console.log(error);
          alert("Signup failed");
        }
      }
    };

  return (
    <div className="h-screen bg-black text-white flex overflow-hidden">

      <div className="bg-[#111010] h-screen sticky top-0 flex ">
        <ArrowBackIcon
          onClick={() => navigate('/')}
          className=" mt-18 ml-15 text-[#a3c721] cursor-pointer   "
        />
      </div>

      <div className="bg-[#111010] "> 
        <img
          src={loginImg}
          alt="login"
          className="h-full object-contain  px-20  "
        />
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center relative overflow-y-auto">
        <img
          src={Line}
          alt="line"
          className="absolute inset-0 w-full h-full object-cover "
        />

        <div className="w-full max-w-md z-10  mt-95 mb-10">
          <img 
            src={logo} 
            alt="logo" 
            className="h-20 mb-6" 
          />
            
          <h2 className="text-[#a3c721] text-3xl font-bold mb-6">
            Sign Up
          </h2>

          <form className="space-y-5  " onSubmit={handleSubmit}>

            <div className="mb-6">
              <label className="text-lime-400 text-sm">User Role</label>

              <div className="relative mt-2">
                <select
                  className="w-full bg-black text-md border-2 border-lime-400 rounded-xl p-4 appearance-none focus:outline-none"
                  onChange={(e) => setRole(e.target.value)}>

                  <option>Select user role</option>
                  <option>Consultant</option>
                  <option>Individual</option>
                </select>

                <ChevronDown className="absolute right-4 top-4 text-lime-400" />
              </div>
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-md">First Name</label>
              <input
                type="text"
                name="fname"
                value={form.fname}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className={`w-full mt-2 bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none"
                  ${errors.fname ? "border" : "border-gray-700 focus:border-[#a3c721]"}`}
              />
              {errors.fname && (
                <p className="text-red-500 text-sm mt-1">{errors.fname}</p>
              )}
        
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-md">Last Name</label>
              <input
                type="text"
                name="lname"
                value={form.lname}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className={`w-full mt-2 bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                  ${errors.lname ? "border" : "border-gray-700 focus:border-[#a3c721]"}`}
              />
              {errors.lname && (
                <p className="text-red-500 text-sm mt-1">{errors.lname}</p>
              )}
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-md">Email ID</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className={`w-full mt-2 bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                  ${errors.email ? "border" : "border-gray-700 focus:border-[#a3c721]"}`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-md">Password</label>

              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your New Password"
                  className={`w-full bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                    ${errors.password ? "border-red-500" : "border-gray-700 focus:border-[#a3c721]"}`}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}


                <div
                  className="absolute right-4 top-4 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}      >
                  {showPassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-md">Confirm Password</label>

              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Enter your New Password"
                  className={`w-full bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                      ${errors.password ? "border-red-500" : "border-gray-700 focus:border-[#a3c721]"}`}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                )}
  

                <div
                  className="absolute right-4 top-4 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
            </div>

            <button  type="submit" className="w-full  text-lg font-bold py-4 rounded-xl  ">
              Sign up
            </button>

            <div className="text-center text-md font-bold ">
              You already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-[#a3c721] font-bold text-md  cursor-pointer underline"
              >
                Sign in
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  
  )
}

export default Signup
