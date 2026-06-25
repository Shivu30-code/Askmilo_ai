import React, { useState } from 'react'
import { ChevronDown } from "lucide-react";
import { categories } from '../data/Categories.js'
import { Button } from "@mui/material";
import { useNavigate } from 'react-router-dom';

const AdminPromptCategories = () => {
    const [selectedCategory, setSelectedCategory] = useState('');
    const navigate = useNavigate();
    
  return (
 
    <div className="bg-black min-h-screen ml-55 mt-20">
        <h2 className='text-xl font-semibold mb-6 '>Create Prompt Categories</h2>

        <div className="flex gap-6 items-start">

            <div className="border-2 border-gray-700 rounded-2xl p-6 bg-black w-full md:w-1/3 sticky top-0  z-10 pb-3 ">
                <div className="relative mb-4 ">
                    <label className="text-gray-300 text-md">Prompt Categories name</label>

                    <select
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full bg-black text-md border-2 border-lime-400 rounded-xl p-4 mt-4 appearance-none focus:outline-none"
                        >
                        <option>Prompt Category</option>
                        {categories.map((item, index) => (
                            <option key={index}>{item}</option>
                        ))}
                    </select>

                    <ChevronDown className="absolute right-4 top-15 text-lime-400" />
                </div>

                <div className='mt-40'>
                    <button 
                        className='px-6 py-3 rounded-xl mt-3 cursor-pointer  text-white'
                        onClick={()=>navigate("/adminPrmoptGen")}
                        >
                        Generate Category
                    </button>

                    <Button
                    variant='outlined'
                    sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        borderRadius: "8px",
                        padding: "8px 50px",
                        textTransform: "none",
                        fontSize: "16px",
                        marginLeft: "20px",
                        marginBottom: "5px",
                        "&:hover": {
                        borderColor: "#fff",
                        backgroundColor: "#000"
                        }
                    }}
                    >
                    Reset
                    </Button>
                </div>
            </div>

            <div className="border-2 border-gray-700 rounded-2xl p-6 bg-black w-full md:w-2/3">
                <h1 className='text-lg'>Prompt Categories List</h1>
                <div className="grid grid-cols-5 gap-3 mt-5">
                    {categories.map((item, index) => (
                    <input 
                        type="text"
                        value={item}
                        readOnly
                        key={index}
                        className="text-white bg-transparent border border-gray-700 rounded px-3 py-2 
                        hover:bg-[#a3c721] hover:border-white hover:border-2 transition duration-200 cursor-pointer"
                    />
                    ))}
                </div>
            </div>

        </div>
    </div>
  )
}

export default AdminPromptCategories
