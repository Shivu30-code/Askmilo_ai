import React, { useState } from 'react'
import logo from "../assets/logo.png";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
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

    if (Object.keys(validationErrors).length > 0) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      localStorage.setItem("role", data.role);

      if (data.role === "admin") {
        navigate("/adminUser");
      } else if (data.role === "user") {
        navigate("/home");
      } else {
        alert(data.message);
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
  <div className="min-h-screen bg-[#111010] flex items-center justify-center">
    <div className="bg-black p-8 rounded-2xl shadow-lg w-full max-w-md text-white">
      <div className="flex flex-col items-center mb-6">
        <img 
          src={logo} 
          alt='logo'
          className='h-20 w-20 mb-3'
        />
        <h2 className='text-2xl '>Welcome To Ask-milo</h2>
      </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-2 text-lg">Email Address</label>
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
                  autoComplete="current-password"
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

            <button
              type="submit"
              className="w-full bg-[#a3c721] text-black text-lg font-semibold py-3 rounded-xl hover:opacity-90"
            >
              Sign In
            </button>

          </form>
      </div>
    </div>
  )
}

export default AdminLogin
