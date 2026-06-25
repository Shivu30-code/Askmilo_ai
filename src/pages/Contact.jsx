import React from 'react'
import logo from '../assets/Group.png'
import msg from '../assets/Message.svg'
import location from '../assets/Location.png'

const Contact = () => {
  return (
    <div className="min-h-screen  text-white px-6 py-12 flex items-center justify-center">
      
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10 ">
            <div className="space-y-6 mt-25">
            
                <img 
                    className="h-20" 
                    src={logo} 
                    alt="logo" 
                />

                <div className="space-y-4">
                    <p className="text-5xl font-bold ml-2">Contact Us</p>

                    <p className="ml-2 text-2xl mt-8">
                    <b>For inquiries or assistance,</b>
                    <br />
                    <b>please contact us at</b>
                    </p>

                    <p className="ml-2 text-2xl mt-8 text-[#a3c721]">Contact info</p>

                    <div className="flex items-center gap-3 ml-2">
                        <img 
                            src={msg} 
                            alt="Message" 
                            className="h-5" 
                        />
                        <span className="text-[#a3c721]">|</span>
                        <a
                            href="mailto:pal513990@gmail.com"
                            className="text-lg "
                        >
                            support@askmilo.ai
                        </a>
                    </div>

                    <div className="flex items-center gap-3 ml-2">
                        <img 
                            src={location} 
                            alt="location" 
                            className="h-5" 
                        />
                        <span className="text-[#a3c721] text-lg ml-1.5">|</span>
                        <span className="text-lg">
                            Texas, United States of America
                        </span>
                    </div>
                </div>
            </div>

            <div className='bg-black rounded py-20 px-8 w-[%10] ml-15  '>
                <div className='mt-18'>
                    <h1 className="text-4xl font-bold text-[#a3c721] mb-10">
                        Connect With Us
                    </h1>

                    <form className="space-y-6">
                        
                        <div>
                            <label className="block mb-2 text-lg">Name</label>
                            <input
                                type="text"
                                placeholder="Full name in here"
                                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-gray-300 placeholder-gray-500 "
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-lg">Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-gray-300 placeholder-gray-500 "
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-lg">Messages</label>
                            <textarea
                                rows="5"
                                placeholder="Write your messages in here"
                                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-gray-300 placeholder-gray-500 "
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full text-lg font-bold py-3 rounded-xl "
                            >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact