import React, { useState } from 'react'
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import WBlink from "../assets/wblink.png";
import { Button } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";



const FlexiblePrice = () => {
    const [isYearly, setIsYearly] = useState(false)
    const [showPlans, setShowPlans] = useState(false);
    const [freePlans,setFreePlans] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const navigate = useNavigate();
    const price = isYearly ? 999 : 499;
    const basicPrice = isYearly ? 999 : 499;
    const proPrice = isYearly ? 1999 : 999;

    const handleFreeTrial = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
        console.log("USER:", user); 


      if (!user) {
        alert("Please login first");
        return;
      }

      // Backend use for free
      await fetch("http://localhost:5000/api/auth/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          type: "free",    
          userId: user._id   
        }),
      });

      // existing code
      const freePlan = {
        plan: "Free Trial",
        amount: 0,
        status: "Active",
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      };

      const existing = JSON.parse(localStorage.getItem("billing")) || [];
      existing.push(freePlan);
      localStorage.setItem("billing", JSON.stringify(existing));
      console.log("USER:", user); 

      toast.success(" You have activated 7 Days Free Trial!");
    };

      const handlePurchase = async (plan, price) => {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        return;
      }

      //  IMPORTANT: type decide karo
      let type = "basic";
      if (plan.includes("Pro")) type = "pro";

      //  BACKEND CALL for paid
      await fetch("http://localhost:5000/api/auth/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          type,
          userId: user._id   
        }),
      });

      // existing code
      const newPlan = {
        plan,
        amount: price,
        status: "Active",
        startDate: new Date().toISOString(),
      };

      const existing = JSON.parse(localStorage.getItem("billing")) || [];
      existing.push(newPlan);
      localStorage.setItem("billing", JSON.stringify(existing));

      toast.success(`${plan} purchased successfully `);
      setShowPlans(false);
    };

    
  return (
    <>
      <div className='p-6  min-h-screen'>
        <div className='flex justify-end gap-4 items-center mb-6'>
          <button 
            className='text-md font-semibold rounded-xl py-3 px-8 cursor-pointer active:scale-95'
            >
            30-Day Free Trial
          </button>
          <WbSunnyOutlinedIcon className='cursor-pointer' />
        </div>
        <div className='mt-20'>
          <h2 className='text-3xl font-bold text-center text-gray-300'>Flexible plan & Pricing</h2>
            <p className='text-xl text-center text-gray-300 mt-5'>
              The flexibility of the ASK milo plan options, such as monthly or yearly subscriptions, 
              combined with the number of seats you select, offers businesses and individuals a tailored 
              approach to meet their unique needs.
            </p>
        </div>

        <div className="w-full md:w-[50%] flex justify-center items-start  ml-120 mt-25">
          <div className="bg-black text-white border-2 border-gray-700 -ml-100 rounded-2xl p-8 w-full md:w-3/4 hover:border-[#a3c721] outline:none">
            <div className="flex items-center gap-2 mb-2 ">
              <img 
                src={WBlink} 
                alt="star" 
                className="w-18 h-18"
              />
              <p className="text-[#a3c721] text-4xl font-semibold">Subscription</p>
            </div>
            <div className="flex justify-center items-center gap-4 mb-6 mt-4">
              <span className={!isYearly ? "text-[#a3c721]" : "text-gray-400"}>
                Monthly
              </span>

              <div
                onClick={() => setIsYearly(!isYearly)}
                className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition ${
                  isYearly ? "bg-[#a3c721]" : "bg-gray-600"
                }`}
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full transition ${
                    isYearly ? "translate-x-7" : "translate-x-0"
                  }`}
                />
              </div>

              <span className={isYearly ? "text-[#a3c721]" : "text-gray-400"}>
                Yearly
              </span>
            </div>

            <ul className="space-y-4 mb-8 text-xl text-gray-300 mt-10 ">
              {[
                "Ability to author custom prompts",
                "Full access to prompt library",
                "Full usage of AI capability",
                "Ability to export prompt results into most languages",
                "Ability to export prompt results to PDF, Word or Clipboard",
                "30 Days Free Trial"
                ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="text-[#a3c721] text-xl">•</span>
                  <span className="text-white ">{item}</span>
                </li>
              ))}
            </ul>

            <div className="text-center mb-6">
              <span className="text-4xl font-bold">
                &#8377;{price}
              </span>

              <span className="text-white  text-2xl">
                {isYearly ? " / yearly" : " / monthly"}
              </span>

              {isYearly && (
                <p className="text-green-400 text-sm text-center mt-2">
                  Save 20% with yearly plan
                </p>
              )}
            </div>

            <div className="flex justify-center">
              <Button variant='outlined'
                onClick={() => setFreePlans(!freePlans)}
                sx={{
                color: "#fff",
                borderColor: "#c6ff00",
                borderRadius: "4px",
                padding: "8px 85px",
                textTransform: "none",
                fontSize: "24px",
                fontWeight:"bolder",
                "&:hover": {
                  borderColor: "#c6ff00",
                  backgroundColor: "#a3c721",
                  color:'#fff'
                }}}>
                  Start Free Trial
              </Button>
            </div>
            <div className="flex justify-center mt-5">
              <Button variant='outlined' 
                onClick={() => setShowPlans(!showPlans)}
                sx={{
                  color: "#fff",
                  borderColor: "#c6ff00",
                  borderRadius: "4px",
                  padding: "8px 88px",
                  textTransform: "none",
                  fontSize: "24px",
                  fontWeight:"bolder",
                  "&:hover": {
                    borderColor: "#c6ff00",
                    backgroundColor: "#a3c721",
                    color:'#fff'
                }}}>
                  Purchase Plan
              </Button>
            </div>
          </div>
          {freePlans && (
            <div className="flex gap-7 mt-10 ml-5">
                
              <div className="bg-black border border-gray-700 rounded-xl p-6 w-80 hover:border-[#a3c721]">

                <div className="flex items-center gap-2 mb-2 ">
                  <img 
                    src={WBlink} 
                    alt="star" 
                    className="w-10 h-10"
                  />
                  <p className="text-[#a3c721] text-xl font-semibold">Free Plans</p>
                </div>
                <p className="text-gray-300 text-xl mb-4 mt-3"> ✔ You can use first free try also</p>

                <ul className="space-y-4 mb-8 text-xl text-gray-300 mt-7 ">
                  {[
                      "5 Prompts per day",
                      "Access to basic prompt library",
                      "Create up to 2 custom prompts",
                      "Basic AI responses",
                      "Copy results to clipboard",
                    ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="text-[#a3c721] text-xl">•</span>
                      <span className="text-white ">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xl text-center font-semibold">Free Trials For 7 Days</p>
                <div className="flex justify-center mt-5">
                  <Button variant='outlined' 
                    onClick={handleFreeTrial}
                    sx={{
                      color: "#fff",
                      borderColor: "#c6ff00",
                      borderRadius: "4px",
                      padding: "5px 30px",
                      textTransform: "none",
                      fontSize: "24px",
                      fontWeight:"bolder",
                      "&:hover": {
                        borderColor: "#c6ff00",
                        backgroundColor: "#a3c721",
                        color:'#fff'
                    }}}>
                      Buy Plan
                  </Button>
                </div>
                
              </div>

            </div>
          )}
          {showPlans && (
            <div className="flex gap-7 mt-10 ml-5">
              <div
                className={`bg-black border rounded-xl p-6 w-72 cursor-pointer
                ${selectedPlan === "Basic" ? "border-[#a3c721]" : "border-gray-700"}`}
                onClick={() => setSelectedPlan("Basic")}
              >
                <div className="flex items-center gap-2 mb-2 ">
                  <img 
                    src={WBlink} 
                    alt="star" 
                    className="w-10 h-10"
                  />
                  <p className="text-[#a3c721] text-xl font-semibold">Basic Plans</p>
                </div>
                <p className="text-gray-300 text-xl mb-4 mt-3"> ✔ Perfect for individuals</p>

                <ul className="space-y-4 mb-8 text-xl text-gray-300 mt-7 ">
                  {[
                      "10 Prompts per day",
                      "Access to basic prompt library",
                      "Create limited custom prompts",
                      "Basic AI responses",
                      "Copy results to clipboard",
                      "Email support"
                    ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="text-[#a3c721] text-xl">•</span>
                      <span className="text-white ">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xl text-center font-semibold"> &#8377; 
                    {basicPrice} {isYearly ? "/ yearly" : "/ monthly"}

                </p>
                <div className="flex justify-center mt-5">
                  <Button variant='outlined' 
                    onClick={() => handlePurchase("Basic Plan", isYearly ? 999 : 499)}
                    sx={{
                      color: "#fff",
                      borderColor: "#c6ff00",
                      borderRadius: "4px",
                      padding: "5px 30px",
                      textTransform: "none",
                      fontSize: "24px",
                      fontWeight:"bolder",
                      "&:hover": {
                        borderColor: "#c6ff00",
                        backgroundColor: "#a3c721",
                        color:'#fff'
                    }}}>
                      Buy Plan
                  </Button>
                </div>
                
              </div>
              <div
                className={`bg-black border rounded-xl p-6 w-72 cursor-pointer
                ${selectedPlan === "Pro" ? "border-[#a3c721]" : "border-gray-700"}`}
                onClick={() => setSelectedPlan("Pro")}
              >
                <div className="flex items-center gap-2 mb-2 ">
                  <img 
                    src={WBlink} 
                    alt="star" 
                    className="w-10 h-10"
                  />
                  <p className="text-[#a3c721] text-xl font-semibold">Pro Plans</p>
                </div>
                <p className="text-gray-300 text-xl mb-3 mt-3"> ✔Best for professionals</p>
                <ul className="space-y-4 mb-8 text-xl text-gray-300 mt-7 ">
                  {[
                      "Unlimited prompts",
                      "Full prompt library access",
                      "Advanced AI capabilities",
                      "Export to PDF, Word, multiple languages",
                      "Priority processing",
                      "Priority support"
                    ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="text-[#a3c721] text-xl">•</span>
                      <span className="text-white ">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xl text-center font-semibold"> &#8377;
                  {proPrice} {isYearly ? "/ yearly" : "/ monthly"}

                </p>
                <div className="flex justify-center mt-5">
                  <Button variant='outlined' 
                    onClick={() => handlePurchase("Pro Plan", isYearly ? 1999 : 999)}
                    sx={{
                      color: "#fff",
                      borderColor: "#c6ff00",
                      borderRadius: "4px",
                      padding: "5px 30px",
                      textTransform: "none",
                      fontSize: "24px",
                      fontWeight:"bolder",
                      "&:hover": {
                        borderColor: "#c6ff00",
                        backgroundColor: "#a3c721",
                        color:'#fff'
                    }}}>
                      Buy Plan
                  </Button>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      <div className=" items-center border-t border-gray-700 p-1 text-gray-400">
        <p className='text-xl text-center mt-3'>
          &copy; Ask Milo Pvt Ltd. All rights reserved 2026
        </p>
      </div> 
    </>
  )
}

export default FlexiblePrice
