import React from "react";
import { Outlet } from "react-router-dom";
import LoginNavbar from "../AfterLogin/LoginNavbar";
import AdminNavbar from "../AdminPage/AdminNavbar";

const AuthLayout = () => {
    const role = localStorage.getItem("role");
  return (
    <div className="flex bg-[#161616] min-h-screen ">
      {role === "admin" ? <AdminNavbar /> : <LoginNavbar />}
      <div className="fixdml-20 group-hover:ml-64 transition-all duration-300 w-full min-h-screen bg-black text-white">
        <Outlet />
      </div>

    </div>
  );
};

export default AuthLayout;


// import React, { useEffect, useState } from "react";
// import { Outlet } from "react-router-dom";
// import LoginNavbar from "../AfterLogin/LoginNavbar";
// import AdminNavbar from "../AdminPage/AdminNavbar";

// const AuthLayout = () => {
//   const [role, setRole] = useState(null);

//   useEffect(() => {
//     const storedRole = localStorage.getItem("role");
//     setRole(storedRole);
//   }, []);

//   return (
//     <div className="flex bg-[#161616] min-h-screen">
      
//       {role === "admin" ? <AdminNavbar /> : <LoginNavbar />}

//       <div className="ml-20 group-hover:ml-64 transition-all duration-300 w-full min-h-screen bg-black text-white">
//         <Outlet />
//       </div>

//     </div>
//   );
// };

// export default AuthLayout;