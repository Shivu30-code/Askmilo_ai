import React, { useEffect, useState } from 'react'
import { categories, data, } from '../data/Categories.js'
import {  ChevronDown, Heart,ChevronRight,ChevronLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom';



const PromptLib = () => {
  const [search, setSearch] = useState('');
  const [prompts, setPrompts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [likes, setLikes] = useState({}); // track likes per prompt
  const [currentPage, setCurrentPage] = useState(1);
  const promptsPerPage = 10;
  const navigate = useNavigate();
  const filteredPrompts = prompts.filter((item) => {
    return (
      (item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())) &&
      (selectedCategory ? item.category === selectedCategory : true)
    );
  });

  const indexOfLastPrompt = currentPage * promptsPerPage;
  const indexOfFirstPrompt = indexOfLastPrompt - promptsPerPage;

  const displayPrompts = filteredPrompts.slice(
    indexOfFirstPrompt,
    indexOfLastPrompt
  );

  const totalPages = Math.ceil(filteredPrompts.length / promptsPerPage);

  
  
  const handleLike = (id, e) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] ? prev[id] + 1 : 1,
    }));
  };
  const fetchPrompts = () => {  
  fetch("http://localhost:5000/api/auth/all")  
    .then(res => res.json())  
    .then(data => {
      console.log("FETCHED:", data);
      setPrompts(data);
    })
    .catch(err => console.log(err));
  };
  useEffect(() => {
  fetchPrompts();
}, []);
    useEffect(() => {
      setCurrentPage(1);
    }, [search, selectedCategory]);
  return (
    <div className='max-w-6xl max-auto ml-45 mt-20'>
      <h1 className='text-4xl font-bold text-center'>Our Best Prompts Categories</h1>
      <p className='text-xl text-center mt-5'>
        To guide you in your journey to elevate your business, we have set out the top prompt categories that you will <br/>
        need to develop your strategies and execution plans - and everything in between. Once you choose <br/>
        the categories that you are interested in, simply explore the powerful prompts in that category that have been pre-
        engineered for you.
       
      </p>
      <div className="grid md:grid-cols-4 gap-3 p-4 mt-5 max-h-60 overflow-y-auto ">

        {categories.map((item, index) => (
          <button  onClick={()=>setSelectedCategory(item)}
            key={index}
            className="px-6 py-3 rounded-xl cursor-pointer bg-gray-200 hover:bg-gray-300 flex-shrink-0 active:scale-95"
          >
            {item} 
          </button>
        ))}
      </div>
      {selectedCategory && (
        <div className="flex justify-center mt-3">
          <button
            onClick={() => setSelectedCategory("")}
            className="px-6 py-2 text-white rounded-lg hover:bg-[#a3c722] transition active:scale-95 ml-250 "
          >
            Clear Filter
          </button>
        </div>
      )}
      
      <h1 className='text-3xl text-center mt-8'>Find the best prompts</h1>
      <p className='text-2xl text-center mt-5'>
        Want to save time - use the search functionality below to search for the prompts that you are most interested in.
      </p>
      <div>
        <h1 className='text-2xl font-bold mt-4'>Search Prompt</h1>
        
        <div className='grid md:grid-cols-4 gap-6 mt-5'>
          <div className='md:col-span-2'>
            <input
              type='text'
              placeholder='search by keywords or tags or category'
              onChange={(e) => setSearch(e.target.value)}
              className='w-full bg-transparent border-2 border-gray-700 rounded-xl px-3 py-4 text-gray-300 focus:border-[#a3c721] outline-none'
            />
          </div>

          <div className="relative">
            <select onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-black text-md border-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none "
            >
              <option>Prompt Category</option>
              {categories.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>

            <ChevronDown className="absolute right-4 top-4 text-[#a3c721]" />
          </div>

          <div className="relative">
            <select onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-black text-md border-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none"
            >
              <option>Most used</option>
              {data.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>

            <ChevronDown className="absolute right-4 top-4 text-[#a3c721]" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-5">
          {displayPrompts.map((item, index) => (
            <div
              key={index}
              // onClick={() => navigate("/PromptGen")}
              className="relative p-4 bg-[#1c1f22] py-10 rounded-xl cursor-pointer hover:bg-[#2a2d31] transition"
            >

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="text-gray-400 text-sm">1 month ago</span>
                <span
                  onClick={(e) => handleLike(index, e)}
                  className="text-white hover:text-red-400"
                >
                  <Heart size={18} className="cursor-pointer" />
                </span>
              </div>

              <h2 className="font-bold">
                {item.title}
              </h2>

              <p className="mt-2 text-gray-300">
                {item.description.length > 80
                  ? item.description.slice(0, 100) + "..."
                  : item.description}
                {item.description.length > 80 }
              </p>

              <p className="mt-3 text-gray-400">{item.category}</p>

              <div className="absolute bottom-4 right-4 flex items-center gap-4">
                <span
                  onClick={(e) => handleCopy(item.description, e)}
                  className="text-gray-400 hover:text-gray-300"
                  >
                </span>
                <span className="flex items-center gap-1 text-white-"><Heart size={18} className="cursor-pointer" /> 
                {likes[index] || 0}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-3 mt-8">

          <span
            onClick={() => {
              if (currentPage > 1) setCurrentPage((prev) => prev - 1);
            }}            disabled={currentPage === 1}
            className="px-4 py-2 cursor-pointer"
          >
           <ChevronLeft />
          </span>

          {Array.from({ length: totalPages }, (_, i) => (
            <span
              key={i}
              onClick={() => {
                if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);

              }}
              className={`px-4 py-2 cursor-pointer
              ${currentPage === i + 1
                }`}
            >
              {i + 1}
            </span>
          ))}

          <span
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2   cursor-pointer"
          >
            <ChevronRight />
          </span>

        </div>
      </div>

    </div>
  ) 
}

export default PromptLib
