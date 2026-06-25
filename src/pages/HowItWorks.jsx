import React from 'react'

const HowItWorks = () => {
  return (
    <div className='mt-20 max-w-6xl mx-auto'>
      <h2 className='text-3xl font-bold text-center'>
        How It Works
      </h2>
      <p className='text-xl font-semibold text-center mt-7'>There are two ways that you can utilize the prompt library</p>
      <div className='flex items-center gap-10  '>
        <div className='rounded-2xl'>
          <iframe width="560" height="315" className='rounded-2xl' src="https://www.youtube.com/embed/exDg_eciZCY?si=5lzKgFxc6klqlwuJ" />
          <p className='text-3xl font-semibold mt-4' >How our AI Prompt Generator Works</p>    
          <p className=' mt-4 text-xl' >
            you can choose the prompt category that interests you <br/> and then search the prompts within that<br/> category.
          </p>
        </div>
        <div>
          <iframe width="560" height="315" className='rounded-2xl ' src="https://www.youtube.com/embed/oGePHybimkk?si=gsWaAv2U58GrXjpr"/>           
          <p className='text-3xl font-semibold mt-4'>How our AI Prompt Generator Works</p>
          <p className=' mt-4 text-xl'>you can use key words to search for prompts.</p>    
        </div>
      </div>
      <div className='mt-25'>
        <h1 className='text-3xl font-bold text-center'>Our Concept</h1>
        <p className='text-2xl  text-center mt-7'>
          The team behind Ask Milo is a leading international management consulting firm. We have used our<br/> extensive knowledge and experience to pre-engineer prompts that you would be paying a consultant to develop for you. These prompts include topics such as strategy and execution and everything in between. These prompts will save you time and money.
        </p>
        <div className='mt-10 '>
          <iframe width="1150" height="250" className='rounded-2xl px-' src="https://www.youtube.com/embed/qGJyxF3YEuk?si=tgw5hYMOxCpKY0uU" />
        </div>
      </div>
    </div>
  )
}

export default HowItWorks

