import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

  import MainLayout from "./layout/MainLayout";
  import AuthLayout from "./layout/AuthLayout";

import Home from "./pages/Home";
import OurSolution from "./pages/OurSolution";
import PromptLib from "./pages/PromptLib";
import Subscriptions from "./pages/Subscriptions";
import Consultant from "./pages/Consultant";
import Contact from "./pages/Contact";
import Login from "./Login&Signup/Login";
import Signup from "./Login&Signup/Signup";
import HowItWorks from "./pages/HowItWorks";
import Forget from "./Login&Signup/Forget";
import Resend from "./Login&Signup/Resend";
import Knowledge from "./component/Knowledge";
import Affilate from "./component/Affilate";
import Loader from "./component/Loader";
import PromptList from "./AfterLogin/PromptList";
import PromptGenerator from "./AfterLogin/PromptGenerator";
import UserProfile from "./AfterLogin/UserProfile";
import FlexiblePrice from "./AfterLogin/FlexiblePrice";
import Billing from "./AfterLogin/Billing";
import AdminLogin from "./AdminPage/AdminLogin";
import AdminUser from "./AdminPage/AdminUser";
import AdminDashboard from "./AdminPage/AdminDashboard";
import AdminPromptCategories from "./AdminPage/AdminPromptCategories";
import AdminPromptGen from "./AdminPage/AdminPromptGen";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("token"); // isko apne authentication logic ke hisab se modify kar sakte hain
  return isLoggedIn ? children : <Navigate to="/promptlist" />;
};

const App = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer); 
  }, [location]);

  return (
    <>
      {loading && <Loader />}
      <div className="app">
        <Routes>

          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/solution" element={<OurSolution />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/prompt-lib" element={<PromptLib />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/consultants" element={<Consultant />} />
            <Route path="/contacts" element={<Contact />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/affiliate" element={<Affilate />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot" element={<Forget />} />
          <Route path="/resend" element={<Resend />} />
          <Route path="/adminlogin" element={<AdminLogin />} />

          

          <Route
            element={
              <ProtectedRoute>
                <AuthLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/adminUser" element={<AdminUser />} />
            <Route path="/adminDashboard" element={<AdminDashboard />} />
            <Route path="/adminPrmoCategory" element={<AdminPromptCategories />} />
            <Route path="/adminPrmoptGen" element={<AdminPromptGen />} />


            <Route path="/promptlist" element={<PromptList />} />
            <Route path="/PromptGen" element={<PromptGenerator />} />
            <Route path="/user" element={<UserProfile />} />
            <Route path="/pricing" element={<FlexiblePrice />} />
            <Route path="/billing" element={<Billing />} />
          </Route>

        </Routes>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </>
  );
};

export default App;