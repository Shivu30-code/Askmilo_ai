import React from "react";

const Subscribe = () => {
  return (
    <div className="max-w-6xl mx-auto bg-[#0b0b0b] mt-10  rounded-xl   py-10">
        <div className="  px-10 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

            <h2 className="text-white text-2xl md:text-3xl font-semibold">  
                Subscribe for more info!
            </h2>

            <div className="w-full md:w-auto flex items-center bg-black border border-gray-700 rounded-xl py-2 px-5 ">
            
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-transparent px-4 py-3 w-full md:w-80 text-gray-300 placeholder-gray-500 focus:outline-none"
                />

                <button className=" rounded-xl active:scale-95 cursor-pointer font-semibold text-md px-8 py-3 mr-3 " required>
                    Subscribe
                </button>
            </div>

        </div>
    </div>
  );
};

export default Subscribe;