import React, { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import loginImg from "../assets/login.png";
import logo from "../assets/Group.png";
import Line from "../assets/line.png";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    return newErrors;
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validate();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length === 0) {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      console.log(res.data);
      console.log("USER DATA:", res.data.user);

      //  MOST IMPORTANT LINE
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "user") {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        toast.success(`Welcome ${res.data.user.firstName} ${res.data.user.lastName} `);
        navigate("/promptlist");
      } else if (res.data.role === "admin") {
        navigate("/adminUser");
      } else {
        alert("Login failed");
      }

    } catch (error) {
      console.log(error);
      alert("Login failed");
    }
  }
};
  return (
    <div className="min-h-screen bg-black text-white flex">

      <div className="bg-[#111010] ">
        <ArrowBackIcon
          onClick={() => navigate(-1)}
          className=" mt-18 ml-15 text-[#a3c721] cursor-pointer"
        />
      </div>

      <div className="bg-[#111010] "> 
        <img
          
          src={loginImg}
          alt="login"
          className="w-full object-contain h-full  px-25 mt-15"
        />
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center relative ">

        <img
          src={Line}
          alt="line"
          className="absolute inset-0 w-full h-full object-cover "
        />

        <div className="w-full max-w-md z-10  mt-15">
          <img 
            onClick={()=>navigate("/adminlogin")}
            src={logo} 
            alt="logo" 
            className="h-20 mb-6" 
          />
          <h2 className="text-[#a3c721] text-3xl font-bold mb-6">Login</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-lg">Email ID</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={handleChange}
                className={`w-full bg-transparent border-2 border-gray-700 rounded-xl px-4 py-3 text-gray-300 
                focus:border-[#a3c721] outline-none ${errors.email ? "border-red-500" : ""}`}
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
                  placeholder="Enter your Password"
                  className={`w-full bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                    ${errors.password ? "border-red-500" : ""}`}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
                <div
                  className="absolute right-4 top-4 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-md mb-5">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-[#a3c721] size-4" />
                Keep me Signed in
              </label>
              <span
                onClick={() => navigate("/forgot")}
                className="text-[#a3c721] cursor-pointer"
              >
                Forgot Password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#a3c721] text-black text-lg font-semibold py-3 rounded-xl hover:opacity-90"
            >
              Sign In
            </button>

            <div className="text-center text-sm">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-[#a3c721] font-semibold cursor-pointer"
              >
                Sign Up
              </span>
            </div>

            <div className="text-center">
              <span
                onClick={() => navigate("/resend")}
                className="text-[#a3c721] font-semibold cursor-pointer"
              >
                Resend Link
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;