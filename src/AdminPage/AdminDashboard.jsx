import React, { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { BarChart, Bar, XAxis, YAxis } from "recharts"; 
import free from '../assets/free.png'
import Bp from '../assets/basic,pro.png'
import total from '../assets/Total.png'
import axios from 'axios';


const AdminDashboard = () => {
  const [stats, setStats] = useState({
    monthly: [],
    yearly: [],
    free: 0,
    basic: 0,
    pro: 0,
    total: 0

  });

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:5000/api/auth/stats")
        .then(res => res.json())
        .then(data => setStats(data));
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  const data = [
    { name: "Free", value: stats.free || 0 },
    { name: "Basic", value: stats.basic || 0 },
    { name: "Pro", value: stats.pro || 0 }
  ];
  const combinedData = stats.monthly.map((m, index) => ({
  name: m._id,
  monthly: m.count,
  yearly: stats.yearly[index]?.count || 0
}));

  console.log("MONTHLY DATA:", stats.monthly);
  return (
    <>
      <div className='flex flex-cols-3 gap-15  ml-50' >
        <div className="bg-black text-white rounded-2xl p-6 w-70 border border-gray-800 shadow-lg mt-10 ">
          <p className='text-lg font-semibold'>Free Trials</p>
          <div className="flex justify-between items-start">
            <h3 className='text-[#a3c721] mt-5 '>{stats.free}</h3>
            <div>
              <img 
                src={free}
                alt='user'
                className='h-12 w-12 mr-5'
              />
            </div>
          </div>
        </div>
        <div className="bg-black text-white rounded-2xl p-6 w-70 border border-gray-800 shadow-lg  mt-10">
          <p className='text-lg font-semibold'>Basic Subscription</p>
          <div className="flex justify-between items-start">
            <h3 className='text-[#a3c721] mt-5 '>{stats.basic}</h3>
            <div>
              <img 
                src={Bp}
                alt='user'
                className='h-12 w-12 mr-5'
              />
            </div>
          </div>
        </div>
        <div className="bg-black text-white rounded-2xl p-6 w-70 border border-gray-800 shadow-lg  mt-10">
          <p className='text-lg font-semibold'>Pro Subscription</p>
          <div className="flex justify-between items-start">
            <h3 className='text-[#AAC528] mt-5 '>{stats.pro}</h3>
            <div>
              <img 
                src={Bp}
                alt='user'
                className='h-12 w-12 mr-5'
              />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black text-white rounded-2xl p-6 w-70 border border-gray-800 shadow-lg ml-50 mt-10 ">
        <p className='text-lg font-semibold'>Total Subscription</p>
          <div className="flex justify-between items-start">
            <h3 className='text-[#a3c721] mt-5 '>{stats.total}</h3>
            <div>
              <img 
                src={total}
                alt='user'
                className='h-14 w-14 mr-5'
              />
            </div>
          </div>
      </div>

      <div className="flex gap-20 ml-50 mt-10">

        <div>
          <PieChart width={300} height={300}>
            <Pie data={data} dataKey="value">
              <Cell fill="#8884d8" />
              <Cell fill="#82ca9d" />
              <Cell fill="#ffc658" />
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        <div className="ml-50 mt-10">
        <BarChart width={600} height={300} data={combinedData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          {/* Monthly */}
          <Bar dataKey="monthly" fill="#82ca9d" />

          {/* Yearly */}
          <Bar dataKey="yearly" fill="#8884d8" />
        </BarChart>
        </div>

      </div>
    </>
  )
}
export default AdminDashboard
