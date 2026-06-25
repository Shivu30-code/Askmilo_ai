import { Box } from '@mui/material'
import React from 'react'
import Blink from "../assets/blink.png";
import { useNavigate } from 'react-router-dom';

const OurSolution = () => {
  const navigate = useNavigate();
  return (
    <Box className='mt-65'>

      <Box className='text-center '>
        <h1 className='text-4xl font-bold mb-8'>
          Our Solution
        </h1>
        <span className='text-2xl  '>
          Welcome to Ask Milo - Your World Class Consultant On Call - all the time
        </span>
      </Box>

      <Box className='ml-36 mt-10'>

        <Box className='flex items-center gap-3'>
          <img 
            src={Blink}
            alt="star"  
            className='w-10 h-15'
          /> 
          <span className='text-3xl font-semibold'>How our AI Prompt Generator Works</span><br/>      
        </Box>

        <p className='mt-4 text-xl ml-13'>
          Drawing on extensive research and experience, we have engineered thousands of pre-defined <br/>
          prompts that you can use to extract market-leading insights to inform your business requirements - from strategy 
          <br/> through to execution and everything in between. The prompt library will be continuously enhanced with 
          <br/> new prompts.
        </p> 

        <span className='block mt-6 text-xl ml-13'>
          All you have to do is insert the details that are relevant to your requirements.
        </span><br/>
          
        <span className='mt-4 text-lg ml-13'>
          You can also develop your own prompts if needed.
        </span><br/>

        <button className=" ml-13 text-white rounded-xl px-25 py-2 mt-5 cursor-pointer btn"
        onClick={()=>navigate('/subscriptions')}>
          Try It for Free
        </button> 

        <Box className='flex items-center gap-3'>
          <img 
            src={Blink} 
            alt="star"  
            className='w-10 h-15'
          /> 
          <span className='text-3xl font-semibold'>Collection of Best Prompts</span>
          
        </Box>
          <p className='mt-4 text-xl ml-13'>
            We will highlight the prompts that are attracting the most attention so that you can see what other smart 
            <br/>users are searching for and using.
          </p>

          <button className=" ml-13 text-white rounded-xl px-12 py-2 mt-5 cursor-pointer btn"
          onClick={()=>navigate('/prompt-lib')}>
            Browse Our collections
          </button> 
        </Box>
      </Box>
    )
  }
export default OurSolution



