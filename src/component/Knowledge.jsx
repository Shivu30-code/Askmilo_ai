import React from 'react'
import { categories } from "../data/Categories.js";
import { useNavigate } from 'react-router-dom';


const Knowledge = () => {
  const navigate = useNavigate()
  return (
    <div className='mt-20 max-w-6xl mx-auto'>
      <h2 className='text-4xl font-bold text-center text-gray-300'>Ask Milo Knowledge Base Categories</h2>
      <p className='text-xl text-center mt-5'>
        In our quest to add more value to our subscribers, we are including a substantial knowledgebase of research, reports and articles that you can use to augment the value that you generate from our prompts. Enjoy.
      </p>
      <div className="grid md:grid-cols-4 gap-3 p-4 mt-5">
      
        {categories.map((item, index) => (
            <button
                key={index}
                className="bt px-6 py-3 rounded-xl cursor-pointer"
            >
                {item}
            </button>
        ))}
        </div>
            <button className="block mx-auto text-white items-center rounded-xl px-25 py-1.5 mt-25 cursor-pointer btn z-20"
              onClick={()=>navigate('/signup')}>
              Get Started 
            </button>
    </div>
  )
}

export default Knowledge
