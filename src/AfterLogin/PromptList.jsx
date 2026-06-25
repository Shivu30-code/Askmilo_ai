import React, { useEffect, useState } from 'react'
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import { useNavigate, } from 'react-router-dom';
import { categories, data } from '../data/Categories.js'
import star from "../assets/star.png";
import { ChevronDown, Heart,Copy,ChevronRight,ChevronLeft  } from "lucide-react";

const PromptList = () => {
  const navigate = useNavigate();
  const [prompts, setPrompts] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [promptType, setPromptType] = useState('all'); // my / all
  const [sortBy, setSortBy] = useState('Most used');
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [likes, setLikes] = useState({}); // track likes per prompt
  const [currentPage, setCurrentPage] = useState(1);
  const promptsPerPage = 10;

  const filteredPrompts = prompts.filter((item) => {
    return (
      (
        (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
        (item.description?.toLowerCase() || "").includes(search.toLowerCase()) ||
        (item.category?.toLowerCase() || "").includes(search.toLowerCase())
      ) &&
      (
        selectedCategory
          ? item.category.toLowerCase().replace(/[^a-z]/g, '') === 
            selectedCategory.toLowerCase().replace(/[^a-z]/g, '')
          : true
      ) &&
      (
        promptType === 'all'
          ? true
          : item.isMine === true
      )
    );
  });
const sortedPrompts = [...filteredPrompts].sort((a, b) => {
  if (sortBy === "Most used") return (b.usage || 0) - (a.usage || 0);

  if (sortBy === "A-Z") return a.title.localeCompare(b.title);

  if (sortBy === "Z-A") return b.title.localeCompare(a.title);

  return 0;
});
  const indexOfLastPrompt = currentPage * promptsPerPage;
  const indexOfFirstPrompt = indexOfLastPrompt - promptsPerPage;

  const displayPrompts = sortedPrompts.slice(
    indexOfFirstPrompt,
    indexOfLastPrompt
  );

  const totalPages = Math.ceil(filteredPrompts.length / promptsPerPage);

  console.log("SORT BY:", sortBy);
console.log("PROMPTS:", prompts);

  const handleLike = (id, e) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] ? prev[id] + 1 : 1,
    }));
  };

  const handleCopy = (text, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
  };
    
  const fetchPrompts = () => {  
  fetch("http://localhost:5000/api/auth/all",{
    cache: "no-store"
  })  
    .then(res => res.json())  
    .then(data => {
      // console.log("FETCHED:", data);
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
    <>
      <div className="p-6">
        
        <div className='flex justify-end gap-4 items-center mr-10'>
          <button className='text-md font-semibold rounded-xl py-3 px-8 mt-2 cursor-pointer active:scale-95'
            onClick={() => navigate('/pricing')}>
            30-Day Free Trial
          </button>
          <WbSunnyOutlinedIcon className='cursor-pointer' />
        </div>

      
        <h1 className='text-4xl font-bold text-center mt-7 text-gray-300'>Prompt Categories</h1>
        <div className="grid md:grid-cols-4 gap-4 p-4 mt-5 max-h-60 overflow-y-auto">
          {categories.map((item, index) => (
            <button
              onClick={() => setSelectedCategory(item)}
              key={index}
              className="py-4 rounded-xl mt-3 cursor-pointer bg-gray-200 hover:bg-gray-300 flex-shrink-0 active:scale-95"
            >
              {item}
            </button>
          ))}
        </div>
        {selectedCategory && (
        <div className="flex justify-center mt-3">
          <button
            onClick={() => setSelectedCategory("")}
            className="px-6 py-2 text-white rounded-lg hover:bg-[#a3c722] transition active:scale-95 ml-300 "
          >
            Clear Filter
          </button>
        </div>
        )}


        <div className='flex justify-between mt-5 items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-300'>Generated Prompts List</h1>
            <p className='text-md text-gray-300'>
              Upgrade to enable more prompts, enhanced prompt writing experience, and extra features
            </p>
          </div>
          <button className='flex items-center gap-2 px-5 py-3 rounded-full mt-3 cursor-pointer'>
            <img src={star} alt='star' className='w-5 h-5' />
            <span
            onClick={()=> {
              localStorage.setItem("selectedPrompt", JSON.stringify({
                title: item.title,
                description: item.description,
                category: item.category,
              }));

              navigate("/PromptGen");
            }}
            
            >
              Add new prompt</span>
          </button>
        </div>


        <div className='grid md:grid-cols-5 gap-4 mt-5'>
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
              className="w-full bg-black text-md border-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none"
            >
              <option>All Prompt Category</option>
                {categories.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-4 text-lime-400" />
          </div>

          <div className="relative">
            <select onChange={(e) => setPromptType(e.target.value)}
              className="w-full bg-black text-md border-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none"
            >
              <option value="my">My Prompt</option>
              <option value="all">All Prompt</option>
            </select>
            <ChevronDown className="absolute right-4 top-4 text-lime-400" />
          </div>

          <div className="relative">
            <select 
              value={sortBy}
              onChange={(e) => {
                console.log("SELECTED:", e.target.value); // 👈 yeh add karo
                setSortBy(e.target.value);
              }}
              className="w-full bg-black text-md border-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none"
            >
              <option value="Most used">Most used</option>
              {data.map((item, index) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-4 text-lime-400" />
          </div>
        </div>


        <div className="grid md:grid-cols-2 gap-4 mt-5">
          {displayPrompts.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate("/PromptGen")}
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
                <span
                  className="text-[#a3c721] text-md cursor-pointer ml-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPrompt(item);
                    setIsOpen(true);
                  }}
                >
                  See More
                </span>
              </h2>

              <p className="mt-2 text-gray-300">
                {item.description.length > 80
                  ? item.description.slice(0, 100) + "..."
                  : item.description}
                {item.description.length > 80 && (
                  <span
                    className="text-[#a3c721] text-md cursor-pointer ml-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPrompt(item);
                      setIsOpen(true);
                    }}
                  >
                    See More
                  </span>
                )}
              </p>

              <p className="mt-3 text-gray-400">{item.category}</p>

              <div className="absolute bottom-4 right-4 flex items-center gap-4">
                <span
                  onClick={(e) => handleCopy(item.description, e)}
                  className="text-gray-400 hover:text-gray-300"
                  >
                  <Copy size={18} />
                </span>
                <span className="flex items-center gap-1 text-white-"><Heart size={18} className="cursor-pointer" /> 
                {likes[index] || 0}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-3 mt-8">
        
          <span

            className="px-4 py-2 cursor-pointer"
            >
            <ChevronLeft 
              onClick={() => {
              if (currentPage > 1) setCurrentPage(prev => prev - 1);
              }} 
            />
          </span>
        
          {Array.from({ length: totalPages }, (_, i) => (
            <span
              key={i}
              onClick={() => setCurrentPage(i + 1)}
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
            <ChevronRight 
              onClick={() => {
              if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
              }}
            />
          </span>
        
        </div>

        {isOpen && selectedPrompt && (
          <div className="fixed inset-0 flex justify-center items-center pointer-events-none">
            <div className="bg-white text-black p-6 rounded-xl w-[500px] text-center shadow-lg pointer-events-auto">
              <h1 className="text-xl font-bold mb-4">Generated Prompt</h1>
              <p className="mb-6">{selectedPrompt.description}</p>
              <button
                className="bg-[#a3c721] text-white px-6 py-2 rounded-full"
                onClick={() => setIsOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className=" items-center border-t border-gray-700 p-1 text-gray-400">
        <p className='text-xl text-center mt-3'>
          &copy; Ask Milo Pvt Ltd. All rights reserved 2026
        </p>
      </div> 
    </>
  )
}
export default PromptList