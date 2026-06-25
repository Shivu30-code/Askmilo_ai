import React from 'react'
import { useEffect, useState } from "react";
import {  Divider } from '@mui/material'
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import { useNavigate } from 'react-router-dom'

const Billing = () => {
    const [billingData, setBillingData] = useState([]);
    const navigate = useNavigate()
    const currentPlan = billingData[0];

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        console.log("USER ID:", user?._id);
        if (!user) return;

        fetch(`http://localhost:5000/api/auth/billing/${user._id}`)
            .then(res => res.json())
            .then(data => {
                setBillingData(data);
            })
            .catch(err => console.log(err));
    }, []);

    const isExpired = currentPlan?.expiresAt
    ? new Date(currentPlan.expiresAt) < new Date()
    : false;

    console.log("BILLING FRONT:", billingData);

  return (
    <>
        <div className='p-6 min-h-screen bg-black'>

            <div className='flex justify-end gap-4 items-center mb-6'>
                <button 
                className='text-md font-semibold rounded-xl py-3 px-8 cursor-pointer active:scale-95 bg-[#a3c721] text-black'
                onClick={()=>navigate('/pricing')}
                >
                30-Day Free Trial
                </button>
                <WbSunnyOutlinedIcon className='cursor-pointer text-white' />
            </div>

            <div className='mt-20 flex gap-85 '>
                <div>
                    <h2 className='text-2xl font-semibold text-gray-300'>Billing</h2>
                    <h4 className='text-xl mt-3 text-gray-400'>
                        Manage and view subscription information
                    </h4>
                </div>

                <div>
                <h2 className='text-2xl font-semibold text-gray-300'>Billing History</h2>
                <h4 className='text-xl mt-3 text-gray-400'>
                    Manage your billing details
                </h4>
                </div>
            </div>

            <div className='flex gap-8 mt-10 items-start'>
                <div className="border border-gray-700 rounded-xl p-6 bg-[#161616] w-full md:w-2/3 h-[400px]">
                    <div className='text-center py-20'>
                        <h2 className='text-xl font-semibold text-gray-300'>
                        Current Plans
                        </h2>

                        <h2 
                            className='text-xl font-semibold text-gray-400 mt-3'>
                            {currentPlan?.type || "No plan"}
                        </h2>

                        <h3 className='text-md text-gray-500 mt-2'>
                            Expiry: {
                                currentPlan?.expiresAt
                                ? new Date(currentPlan.expiresAt).toLocaleDateString()
                                : "N/A"
                            }
                        </h3>

                        {isExpired && (
                            <p className="text-red-500 mt-2">
                                Plan Expired 
                            </p>
                        )}
                    </div>
                </div>

                <div className="border border-gray-700  overflow-hidden w-full md:w-2/3 bg-[#161616] min-h-[500px] ">

                    <div className="grid grid-cols-4 border-b border-gray-700 p-4 font-semibold text-gray-200">
                        <span>Date</span>
                        <span>Plan</span>
                        <span>Amount</span>
                        <span>Status</span>
                    </div>


                    {Array.isArray(billingData) ? (
                        billingData.length > 0 ? (
                            billingData.map((item, index) => (
                            <div key={index} className="grid grid-cols-4 p-4 text-gray-300">
                                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                                <span>{item.type}</span>
                                <span>₹{item.amount}</span>
                                {/* <span>{item.currency === "USD" ? `$${item.amount}` : `₹${item.amount}`}</span> */}
                                <span className="text-green-400">{item.status}</span>
                            </div>
                            ))
                        ) : (
                            <h2 className="text-gray-400 text-center mt-10">No Result Found</h2>
                        )
                        ) : (
                        <h2 className="text-red-400 text-center mt-10">Data error (not array)</h2>
                    )}

                    <div className="flex justify-between items-center border-t border-gray-700 p-4 text-gray-400 text-sm mt-84  ">
                        <div>Rows per page: 10</div>
                        <div>0-0 of 0</div>
                    </div>
                </div>
            </div>  
        </div>

        <div className=" items-center border-t border-gray-700 p-1 text-gray-400">
            <p className='text-xl text-center mt-3'>
                &copy; Ask Milo Pvt Ltd. All rights reserved 2026
            </p>
        </div> 
    </>
  )
};

export default Billing;


