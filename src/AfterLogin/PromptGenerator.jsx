import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import wblink from "../assets/wblink.png";
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import { ChevronDown } from "lucide-react";
import { categories } from '../data/Categories.js'
import { useNavigate,useLocation  } from 'react-router-dom';

const PromptGenerator = () => {
  const navigate = useNavigate();
  const location = useLocation();

//   const promptText = location.state?.promptText || "";
//   const promptTitle = location.state?.promptTitle || "";
//   const promptCategory = location.state?.promptCategory || "";

// const [selectedCategory, setSelectedCategory] = useState(promptCategory);

//   // const [selectedCategory, setSelectedCategory] = useState('');
//   const [title, setTitle] = useState(promptTitle);
//   const [description, setDescription] = useState(promptText);
//   const [generatedPrompt, setGeneratedPrompt] = useState(promptText);
const savedPrompt = JSON.parse(localStorage.getItem("selectedPrompt")) || {};

const [selectedCategory, setSelectedCategory] = useState(savedPrompt.category || '');
const [title, setTitle] = useState(savedPrompt.title || '');
const [description, setDescription] = useState(savedPrompt.description || '');
const [generatedPrompt, setGeneratedPrompt] = useState(savedPrompt.description || '');

  const handleGenerate = () => {
    const finalPrompt = `${title} - ${description}`;
    setGeneratedPrompt(finalPrompt);
  };
// useEffect(() => {
//   setTitle(promptTitle);
//   setDescription(promptText);
//   setGeneratedPrompt(promptText);
//   setSelectedCategory(promptCategory);
// }, [promptTitle, promptText, promptCategory]);

  const handleExecute = async () => {
    try {
      const finalPrompt = generatedPrompt || `${title} - ${description}`;

      if (!title || !description) {
        alert("Fill all fields first");
        return;
      }

      const res = await fetch("http://localhost:5000/api/auth/prompts/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description: finalPrompt,
          category: selectedCategory
        })
      });

      const data = await res.json();

      console.log("Response:", data);

      if (res.ok) {
        alert(data.message);
        setTimeout(() => {
          navigate("/promptlist");
        }, 300);
      }

    } catch (err) {
      console.log("ERROR:", err);
    }
  };
  return (
    <div className='p-6  min-h-screen'>
  
      <div className='flex justify-end gap-4 items-center mb-6'>
        <button 
          className='text-md font-semibold rounded-xl py-3 px-8 cursor-pointer active:scale-95'
          onClick={()=>navigate('/')}
        >
          30-Day Free Trial
        </button>
        <WbSunnyOutlinedIcon className='cursor-pointer' />
      </div>

 
      <div className=' mb-8'>
        <h2 className='text-3xl text-white font-bold mb-2'>Prompt Generator</h2>
        <p className='text-gray-300 text-lg'>Create custom prompts tailored to your use case.</p>
      </div>

     
      <div className="flex justify-center gap-20 ">
  
        <div className="border-2 border-gray-700 rounded-2xl p-6 bg-black w-full md:w-1/3">
          <div className='md:col-span-2 mb-4'>
            <label className="text-gray-300 text-md">Task or Instruction (Required)</label>
            <input
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Enter Task or Instruction'
              className='w-full bg-transparent border-2 border-gray-700 rounded-xl px-3 py-4 mt-2 text-gray-300 focus:border-[#a3c721] outline-none'
            />
          </div>

          <div className="relative mb-4">
            <label className="text-gray-300 text-md">Category name</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-black text-md border-2 border-lime-400 rounded-xl p-4 mt-2 appearance-none focus:outline-none"
            >
              <option>Prompt Category</option>
              {categories.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-13 text-lime-400" />
          </div>

          <div className='mb-4'>
            <label className="text-gray-300 text-md">Context</label> <br/>
            <textarea
              placeholder='Enter Context here'
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full bg-transparent border-2 border-gray-700 rounded-xl px-3 py-2 text-gray-300 mt-2 focus:border-[#a3c721] outline-none'
            />
          </div>

          <div className='flex ml-18 gap-4 items-center'>
            <button 
              onClick={handleGenerate}
              className=' cursor-pointer rounded-xl py-3 px-8 border-2 border-[#a3c721]  hover:bg-lime-400/10'>
              Generate Prompts
            </button>
            <Button 
              variant='outlined'
              sx={{
                color: "#c6ff00",
                borderColor: "#c6ff00",
                borderRadius: "12px",
                padding: "8px 30px",
                textTransform: "none",
                fontSize: "16px",
                "&:hover": {
                  borderColor: "#c6ff00",
                  backgroundColor: "rgba(198,255,0,0.1)"
                }
              }}
            >
              Reset
            </Button>
          </div>
        </div>

        <div className="border-2 border-gray-700 rounded-2xl p-6 bg-black w-full md:w-1/3 flex flex-col justify-between">
          <div className="mb-4 ">
            <img src={wblink} alt='star' className=''/>
            <p 
              className='text-gray-300'>
              {generatedPrompt || "Your prompt shows up here"}
            </p>
          </div>
          <button
            onClick={handleExecute} 
            className='rounded-xl py-3 px-5 border-2 border-[#a3c721] cursor-pointer  hover:bg-lime-400/10 mx-auto'>
            Prompt Execute

          </button>
        </div>
      </div>
    </div>
  )
}

export default PromptGenerator