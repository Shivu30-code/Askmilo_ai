import React from 'react'
import loginImg from "../assets/login.png";
import logo from "../assets/Group.png";
import Line from "../assets/line.png";


const Resend = () => {
  return (
    <div className="min-h-screen bg-black text-white flex">


        <div className="bg-[#111010] "> 
            <img
            src={loginImg}
            alt="login"
            className="w-full object-contain   h-[%100] px-25 mt-15  "
            />
        </div> 

        <div className="w-full lg:w-1/2 flex items-center justify-center relative">    
            <img
                src={Line}
                alt="line"
              className="absolute inset-0 w-full h-full object-cover "
            />

            <div className="w-full max-w-md z-10  mt-15">
        
                <img 
                    src={logo} 
                    alt="logo" 
                    className="h-25 mb-6" 
                />
        
                <h2 className="text-[#a3c721] text-4xl font-bold mb-6">
                   Resend Link
                </h2>        

                <div className="mb-6">
                    <label className="text-gray-300 text-md">Email ID</label>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full mt-2 bg-transparent border-2 border-gray-700 rounded-xl p-4 focus:border-[#a3c721] outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#a3c721] text-black text-lg font-semibold py-3 rounded-xl hover:opacity-90"
                    >
                    Send Mail
                </button>

            </div>
        </div>
    </div>
  )
}

export default Resend
