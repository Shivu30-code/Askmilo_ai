import React from "react";
import Price from '../assets/pricing.png'
import WBlink from "../assets/wblink.png";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Consultant = () => {
    const navigate = useNavigate()
  return (
    <div className="bg-black min-h-screen flex items-center justify-between max-w-6xl  mx-auto px-6">

        <div className="bg-[#1b1a1a] text-gray-200   rounded-2xl p-8 md:p-12 max-w-3xl -ml-10 w-[50%]">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-6 ">
                Consultants Plan
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
                We understand that Ask Milo will significantly impact the management
                consulting industry. If you are a consultant, why don’t you join us.
                You can leverage Ask Milo in the following ways:
            </p>

            <ol className="list-decimal pl-6 space-y-5 text-lg text-gray-300 leading-relaxed">
                <li>
                    You can utilize the platform to offer your clients a superior
                    consulting service – placing you ahead of your competitors
                </li>

                <li>
                    We will be offering our corporate clients the opportunity to
                    augment their Ask Milo experience with consulting support and we
                    will be calling on our Consultant Subscribers to partner with us
                    to provide this service
                </li>

                <li>
                    We will soon have a full consulting toolkit that you can subscribe
                    to and use with your clients
                </li>

                <li>
                    We will soon have a “White Label” version of Ask Milo that you can
                    brand with your branding
                </li>

                <li>
                    You can sign-up for our Affiliate Program and receive a percentage
                    of the subscription fees for any subscribers you generate
                </li>
            </ol>

            <div className="mt-8 space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                    We don’t believe that Ask Milo will fully replace consultants – but
                    rather augment their services. We will be offering corporate clients
                    the opportunity to have a consultant work alongside them to leverage
                    Ask Milo and we will need a bench of excellent consultants to
                    provide this service.
                </p>

                <p>
                    We will be stronger together – so please join us by sending an email
                    to <span className="text-white font-semibold">consultants@askmilo.ai</span>
                </p>
            </div>
        </div>
       <div className="mr-25">
            <img
                src={Price}
                alt="Price"
                className="max-w-md w-full h-full " 
            />
            <button className="mt-6 px-10 py-3  rounded-xl text-lg mr- font-bold"
            onClick={()=>navigate('/signup')}>
              30 - Days Free Trial For All Subscriptions
            </button>

            <div className="bg-[#1b1a1a] text-gray-200 mt-15  rounded-2xl p-8 md:p-12 max-w-3xl -bg-conic  w-[100%]">

                <div className="bg-[#030303] text-gray-200 rounded-2xl p-8 md:p-12 border border-gray-700 shadow-lg ">

                    <div className="flex items-center gap-3">
                        <img 
                            src={WBlink} 
                            alt="star" 
                            className="w-12 h-12"
                        />
                        <p className="text-[#a3c721] text-4xl font-semibold">
                            Consultants
                        </p>
                    </div>

                    <div className="mt-10 text-center">
                        <p className="text-4xl font-bold text-white">
                            $
                            <span className="text-white text-2xl font-normal">
                            {''} / Yearly
                            </span>
                        </p>
                    </div>

                    <div className="flex justify-center mt-10">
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
  );
};

export default Consultant;