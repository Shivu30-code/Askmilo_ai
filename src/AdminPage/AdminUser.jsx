import React, { useEffect, useState } from "react";
import { categories, data, prompts } from '../data/Categories.js'
import { ChevronDown } from "lucide-react";
import { Button } from "@mui/material";
import  axios  from "axios"

const AdminUsers = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [users, setUsers] = useState([]); 
  const [showExportData, setShowExportData] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
try {
    const res = await axios.get("http://localhost:5000/api/auth/users");
    
    console.log("API DATA:", res.data); //

    setUsers(res.data);
  } catch (err) {
    // console.error("ERROR:");
  }
};

  const handleExport = () => {
  const headers = ["ID", "Name", "Email", "Role", "Plan", "Expire"];

  const rows = users.map(user => [
    user._id,
    `${user.firstName} ${user.lastName}`,
    user.email,
    user.role,
    user.plan || "Free",
    user.expireDate
      ? new Date(user.expireDate).toLocaleDateString()
      : "-"
  ]);
};
const handleDelete = async (id) => {
  try {
    await fetch(`http://localhost:5000/api/auth/user/delete/${id}`, {
      method: "DELETE"
    });

    // UI refresh
    setUsers(prev => prev.filter(user => user._id !== id));

  } catch (err) {
    console.log(err);
  }
};
  return (
    <>
      <div className="bg-black min-h-screen flex justify-end -ml-7 mt-10">
  
        <div className="w-full lg:w-[85%] p-6 text-white">

          <div className="mb-6">
            <h2 className="text-xl mb-4 font-semibold">Filter by</h2>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative"> Select User Role
                <select className="w-full bg-black text-md border-2 mt-2  border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none">
                  <option>Select User Role</option>
                  <option>Consultant</option>
                  <option>Individual</option>
                </select>
                <ChevronDown className="absolute right-4 top-13 text-lime-400" />
              </div>

            <div className="relative">Subscriptions Options
              <select className="w-full bg-black text-md border-2 mt-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none">
                <option>Select Type</option>
                <option>Free</option>
                <option>Purchase Plan</option>
              </select>
              <ChevronDown className="absolute right-4 top-13 text-lime-400" />
            </div>

            <div className="relative">Subscriptions Plan Type
              <select 
                className="w-full bg-black text-md border-2 mt-2 border-gray-700 rounded-xl p-4 appearance-none focus:border-[#a3c721] outline-none"
                >
                <option>Plan Type</option>
                <option>Monthly</option>
                <option>Yearly</option>
      
              </select>
              <ChevronDown className="absolute right-4 top-13 text-lime-400" />
            </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-4 items-center">
              <div className="relative w-64">
                <label className=" mb-1 block">From</label>

                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full bg-black border border-gray-700 px-3 py-2 rounded-xl text-white appearance-none"
                />

                <ChevronDown className="absolute right-3 top-10 text-lime-400 pointer-events-none" />
              </div>

              <div className="relative w-64">
                <label className=" mb-1 block">To</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full bg-black border border-gray-700 px-3 py-2 rounded-xl text-white appearance-none"
                />
                <ChevronDown className="absolute right-3 top-10 text-lime-400 pointer-events-none" />
              </div>
              <div className='mt-6'>
                <button
                  type="submit"
                  className=" bg-[#a3c721]  text-lg font-semibold py-2 px-12 rounded-xl hover:opacity-90 mt-2"
                >
                  Apply
                </button>
                <Button variant='outlined'  
                  onClick={() => navigate("/login")} 
                  sx={{
                    color: "#c6ff00",
                    borderColor: "#c6ff00",
                    borderRadius: "12px",
                    padding: "8px 45px",
                    textTransform: "none",
                    fontSize: "16px",
                    marginLeft:"20px",
                    marginBottom:"5px",
                    "&:hover": {
                      borderColor: "#c6ff00",
                      backgroundColor: "rgba(198,255,0,0.1)"
                    }
                  }}>
                  Clear 
                </Button>
              </div> 
            </div>
          </div>

          <div className="bg-[#111] w-full rounded-xl border border-gray-800 overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-800">
              <h2 className="text-lg font-semibold text-[#a3c721]">User Details</h2>
              <button
                onClick={() => setShowExportData(prev => !prev)}
                className=" text-white px-4 py-2 rounded-lg">
                Exports Data
              </button>
            </div>


            {showExportData && (
              <div className="mt-6 bg-[#111] p-4 rounded-xl border border-gray-800">
                <h2 className="text-lg font-semibold text-[#a3c721] mb-4">
                  Exported User Data
                </h2>

                <table className="w-full text-left text-sm">
                  <thead className="text-gray-400">
                    <tr>
                      <th className="p-2">ID</th>
                      <th className="p-2">Name</th>
                      <th className="p-2">Email</th>
                      <th className="p-2">Role</th>
                      <th className="p-2">Plan</th>
                          <th className="p-2">Action</th> {/* ✅ ADD */}

                    </tr>
                  </thead>

                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td className="p-2">{user._id}</td>
                        <td className="p-2">
                          {user.firstName} {user.lastName}
                        </td>
                        <td className="p-2">{user.email}</td>
                        <td className="p-2">{user.role}</td>
                        <td className="p-2">{user.plan || "Free"}</td>
                        <td className="p-2">
                    <button
                      className="text-white hover:underline rounded-xl px-2 py-3"
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex justify-end items-center gap-6 p-4 border-t border-gray-800 text-gray-400 text-sm">
              <span>Rows per page: 5</span>
              <span>0-0 of 0</span>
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
  );
};

export default AdminUsers;