import React, { useState } from 'react'
import Price from '../assets/pricing.png'
import WBlink from "../assets/wblink.png";
import { Button } from "@mui/material";


const Subscriptions = () => {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="max-w-6xl mx-auto px-6 mt-15">

      <p className="text-center text-4xl font-bold ">Flexible Plan & Pricing</p>

      <p className="mt-5 text-center text-xl -ml-15 md:text-xl">
        You are free to choose whether you want an annual or monthly subscription.
        The annual subscription ensures that <br/> you receive 2 months free subscription.
        If you choose the monthly subscription, you can cancel this at any time.
      </p>

      <p className="mt-5 text-center -ml-15 text-xl md:text-xl">
        The subscription will include full access to the Ask Milo functionality.
        You will not be required to sign up for any LLM <br/> as this is built into our functionality.
      </p>

      <p className="mt-5 text-center -ml-15 text-xl md:text-xl">
        We want you to test the power of Ask Milo so your first 7 days are FREE
      </p>  

      <div className="flex justify-center items-center gap-4 mt-6">

        <span className={`${!isYearly ? "text-black" : "text-gray-400"}`}>
          Monthly
        </span>

        <div
          onClick={() => setIsYearly(!isYearly)}
          className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer border-2 border-lime-400 ${
            isYearly ? "bg-[#a3c721]" : "bg-white"
          }`}>

          <div
            className={`w-6 h-6 rounded-full transition ${
              isYearly ? "translate-x-8 bg-white" : "bg-black"
            }`}
          />
        </div>
        <span className={`${isYearly ? "text-black" : "text-gray-400"}`}>
          Yearly
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-10  mt-12">
        <div className="w-full  md:w-[45%] mb-41 flex flex-col items-center">
          <img 
            src={Price} 
            alt="Price" 
            className="max-w-md w-full " 
          />
          <button className="mt-6 px-10 py-3  rounded-xl text-lg font-bold">
            30 - Days Free Trial For All Subscriptions
          </button>
        </div>

        <div className="w-full md:w-[45%] flex justify-center -mr-20">
          <div className="bg-black text-white border border-gray-700 -ml-100 rounded-2xl p-8 w-[350px]">
            <div className="flex items-center gap-2 mb-2 ">
              <img 
                src={WBlink} 
                alt="star" 
                className="w-18 h-18"
               />
                <p className="text-[#a3c721] text-4xl font-semibold">Subscription</p>
              </div>

              <ul className="space-y-4 mb-8  ">
                {[
                  "Ability to author custom prompts",
                  "Full access to prompt library",
                  "Full usage of AI capability",
                  "Ability to export prompt results into most languages",
                  "Ability to export prompt results to PDF, Word or Clipboard"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="text-[#a3c721] text-xl">•</span>
                    <span className="text-white ">{item}</span>
                  </li>
                ))}
              </ul>

          <div className="text-center mb-6">
            <span className="text-4xl font-bold">
              ${isYearly ? "313" : "19"}
            </span>

            <span className="text-white  text-2xl">
              {isYearly ? " / yearly" : " / monthly"}
            </span>
          </div>

          <div className="flex justify-center">
            <Button variant='outlined' sx={{
              color: "#c6ff00",
              borderColor: "#c6ff00",
              borderRadius: "4px",
              padding: "8px 50px",
              textTransform: "none",
              fontSize: "16px",
              "&:hover": {
                borderColor: "#c6ff00",
                backgroundColor: "#a3c721"
              }}}>
                Purchase
            </Button>
          </div>
        </div>
      </div>
      </div>   
    </div>
  )
}

export default Subscriptions
