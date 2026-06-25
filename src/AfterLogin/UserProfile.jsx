import React, { useEffect, useRef, useState } from 'react'
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from 'react-router-dom';


const countries = [
  { code: "US", dial_code: "+1", flag: "https://flagcdn.com/us.svg" },
  { code: "GB", dial_code: "+44", flag: "https://flagcdn.com/gb.svg" },
  { code: "IN", dial_code: "+91", flag: "https://flagcdn.com/in.svg" },
  { code: "CA", dial_code: "+1", flag: "https://flagcdn.com/ca.svg" },
  { code: "AU", dial_code: "+61", flag: "https://flagcdn.com/au.svg" },
];

const FlagDropdown = ({ selected, setSelected }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <div className="relative w-32" ref={dropdownRef}>
      <span
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full bg-[#111318] border border-gray-700 rounded-xl px-3 py-2 text-white cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <img src={selected.flag} alt="flag" className="w-5 h-3 rounded-sm" />
          <span>{selected.dial_code}</span>
        </div>
        <span className="text-gray-400">▾</span>
      </span>

      {open && (
        <div className="absolute mt-1 w-full bg-[#111318] border border-gray-700 rounded-xl z-10 max-h-48 overflow-y-auto">
          {countries.map((country) => (
            <div
              key={country.code}
              onClick={() => {
                setSelected(country);
                setOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-800 cursor-pointer"
            >
              <img src={country.flag} alt="flag" className="w-5 h-3 rounded-sm" />
              <span>{country.dial_code}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const UserProfile = () => {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [phone, setPhone] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    password: "",
    newPassword: "",
    ConfirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.password) {
      newErrors.password = "old Password is required";
    }
    if(!form.newPassword){
      newErrors.newPassword = "New password is required"
    }
    if(!form.ConfirmPassword){
      newErrors.ConfirmPassword = "Confirm password is required"
    }else if(form.ConfirmPassword !== form.newPassword){
      newErrors.ConfirmPassword = "Password does not matches"
    }
    return newErrors;
  };
  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
      console.log("USER:", storedUser); // debug


    if (storedUser) {
      setForm((prev) => ({
        ...prev,
        firstName: storedUser.firstName || "",
        lastName: storedUser.lastName || ""
      }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
  }

  const handleProfileUpdate = async () => {
  try {
      const user = JSON.parse(localStorage.getItem("user"));
         console.log("EMAIL:", user?.email);
      console.log("USER:", user);



    const res = await fetch("http://localhost:5000/api/auth/user/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        // userId: user._id,
        firstName: form.firstName,
        lastName: form.lastName,
        email: user.email
      })
    });

    const data = await res.json();
    console.log("Response:", data);
     if (!res.ok) {
      alert("Update failed ");
      return;
    }

    // update localStorage
    localStorage.setItem("user", JSON.stringify(data.user));
    setForm((prev) => ({
  ...prev,
  firstName: data.user.firstName,
  lastName: data.user.lastName
}));


    alert("Profile updated successfully ");
  } catch (err) {
    console.log(err);
  }
};
  return (
    <>
      <div className='p-6  min-h-screen'>
        <div className='flex justify-end gap-4 items-center mb-6'>
          <button 
            className='text-md font-semibold rounded-xl py-3 px-8 cursor-pointer active:scale-95'
            onClick={()=>navigate('/pricing')}
            >
            30-Day Free Trial
          </button>
          <WbSunnyOutlinedIcon className='cursor-pointer' />
        </div>

        <div className='mt-8 flex gap-65'>
          <div>
            <h2 className='text-2xl font-semibold text-gray-300'>Account Settings</h2>
            <h4 className='text-xl mt-3 text-gray-300'>Manage your account settings</h4>
          </div>
          <div className='ml-45'>
            <h2 className='text-2xl font-semibold text-gray-300 '>Security Settings</h2>
            <h4 className='text-xl mt-3 text-gray-300'>Manage your account settings</h4>
          </div>
  
        </div>

        <form className='mt-15 flex gap-10 ' >
          <div className="border-2 border-gray-700 rounded-2xl p-6 bg-[#161616] w-full md:w-2/3 ">
            <h2 className='text-2xl font-bold text-gray-300'>Update</h2>

            <div className='md:col-span-2 mb-4 mt-6'>
              <label className="text-gray-300 text-md">First Name</label>
              <input
                type='text'
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder='Enter Your Name'
                className='w-full bg-transparent border-2 border-gray-700 rounded-xl px-3 py-4 mt-2 text-gray-300 focus:border-[#a3c721] outline-none'
              />
            </div>
            <div className='md:col-span-2 mb-4'>
              <label className="text-gray-300 text-md">Last Name</label>
              <input
                type='text'
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder='Enter your Name '
                className='w-full bg-transparent border-2 border-gray-700 rounded-xl px-3 py-4 mt-2 text-gray-300 focus:border-[#a3c721] outline-none'
              />
            </div>
  
            <div className='md:col-span-2 mb-4'>
              <label className="text-gray-300 text-md">Phone Number</label>
              <div className="flex items-center gap-2 mt-2">
                <FlagDropdown selected={selectedCountry} setSelected={setSelectedCountry} />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="flex-1 bg-[#111318] border border-gray-700 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
            </div>

            <div>
              <button 
                className='rounded-xl px-6 py-3 ml-50'
                type="button"
                onClick={handleProfileUpdate} 
              >
                Update
              </button>
            </div>
          </div>

          <div className="border-2 border-gray-700 rounded-2xl p-6 bg-[#161616] w-full md:w-2/3">
            <p className='text-md text-gray-300'>Keep your account secure by updating your password regularly</p>

            <div className='md:col-span-2 mb-4 mt-6'>
              <label className="text-gray-300 text-md">Old Password</label>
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
            <div className='md:col-span-2 mb-4 mt-6'>
              <label className="text-gray-300 text-md">New Password</label>
              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  placeholder="Enter your Password"
                  className={`w-full bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                    ${errors.password ? "border-red-500" : ""}`}
                />
                {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>
                )}
                <div
                  className="absolute right-4 top-4 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                  >
                  {showPassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
            </div>
            <div className='md:col-span-2 mb-4 mt-6'>
              <label className="text-gray-300 text-md">Confirm Password</label>
              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="ConfirmPassword"
                  value={form.ConfirmPassword}
                  onChange={handleChange}
                  placeholder="Enter your Password"
                  className={`w-full bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-lime-400 outline-none
                    ${errors.ConfirmPassword ? "border-red-500" : ""}`}
                />
                {errors.ConfirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.ConfirmPassword}</p>
                )}
                <div
                  className="absolute right-4 top-4 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                  >
                  {showPassword ? <EyeOff /> : <Eye />}
                </div>
              </div>
            </div>

            <div >
              <button 
                type='submit'
                className='rounded-xl px-9 py-3 ml-50'
                >
                Update Password
              </button>
            </div>
          </div>
        </form>
      </div>
      <div className=" items-center border-t border-gray-700 p-1 text-gray-400">
        <p className='text-xl text-center mt-3'>
          &copy; Ask Milo Pvt Ltd. All rights reserved 2026
          </p>
      </div> 
    </>
  )
}

export default UserProfile
