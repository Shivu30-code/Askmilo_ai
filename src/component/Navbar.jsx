import React, { useState } from 'react'
import { Box, Button, Drawer, IconButton } from '@mui/material'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/Group.png'
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import { NavLink } from "react-router-dom";

const Navbar = () => {

  const location = useLocation()
  const path = location.pathname;

  const [open, setOpen] = useState(false)

  const toogleDrawer = (state) => {
    setOpen(state)
  }

  const navigate = useNavigate();
  const navLink = (
    <Box className='flex flex-col justify-between h-full p-5 text-lg cont'>  
      <Box className='flex justify-center -mb-20'>
        <img 
          className='h-15 logo' 
          src={logo} 
          alt="logo"
        />
      </Box>
      <Box className='flex flex-col gap-1'>
        <NavLink to="/" className={`rounded-full px-5 py-2  
          ${path === "/" ? "bg-[#a3c721] text-black" : ""}`}>
          Home
        </NavLink>
        <NavLink to="/solution" className={`rounded-full px-5 py-2 nav 
            ${path === "/" || path === "/solution"? "bg-[#a3c721] text-black": ""}`}>
          Our Solutions
        </NavLink>
        <NavLink to="/how-it-works" className={`rounded-full px-5 py-2 nav 
            ${path === "/" || path === "/how-it-works"? "bg-[#a3c721] ": ""}`}>
          How it works
        </NavLink>
        <NavLink to="/prompt-lib" className={`rounded-full px-5 py-2 nav 
            ${path === "/prompt-lib" ? "bg-[#a3c721] text-black" : ""}`}>
          Prompt Library
        </NavLink>
        <NavLink to="/subscriptions" className={`rounded-full px-5 py-2 nav 
          ${path === "/subscriptions" ? "bg-[#a3c721] text-black" : ""}`}>
          Subscriptions
        </NavLink>
        <NavLink to="/consultants" className={`rounded-full px-5 py-2 nav 
          ${path === "/consultants" ? "bg-[#a3c721] text-black" : ""}`}>
          Consultants
        </NavLink>
        <NavLink to="/contacts" className={`rounded-full px-5 py-2 nav 
          ${path === "/contacts" ? "bg-[#a3c721] text-black" : ""}`}>
          Contacts
        </NavLink>

      </Box>
  
      <Box className='flex flex-col gap-3 mt-10'>
         <button className='text-white rounded-xl py-2 cursor-pointer active:scale-95 ' 
         onClick={()=>navigate('/signup')}>
          Sign up
        </button>
        <Button variant="outlined" onClick={()=>navigate('/login')} sx={{
          color: "#c6ff00",
          borderColor: "#c6ff00",
          borderRadius: "12px",
          padding: "8px 30px",
          textTransform: "none",
          fontSize: "16px",
          "&:hover": {
            borderColor: "#c6ff00",
            backgroundColor: "rgba(198,255,0,0.1)"
        }}}>
          Login
        </Button>
      </Box>
    </Box>
  )

  return (
    <Box className="bg-black text-white sticky top-0 z-50">

      <Box className='flex justify-between items-center px-10 py-3 text-lg'>

        <IconButton
          sx={{ display: { xs: 'block', lg: 'none' }, color: 'white' }}
          onClick={() => toogleDrawer(true)}>
          <MenuIcon />
        </IconButton>

        <Box
          sx={{ display: { xs: 'none', lg: 'flex' } }} className='items-center gap-10 w-full justify-between'>
          <img className='h-15 cursor-pointer logo' src={logo} alt="logo"/>

          <Box className='flex gap-10'>
            <NavLink to="/" className={({isActive}) => isActive ? "text-[#a3c721]" : ""}>
              Home
            </NavLink>
            <Link to='/solution'>Our Solutions</Link>
            <Link to='/how-it-works'>How it works</Link>
            <NavLink to="/prompt-lib" className={({isActive}) => isActive ? "text-[#a3c721]" : ""}>
              Prompt Library
            </NavLink>
            <NavLink to="/subscriptions" className={({isActive}) => isActive ? "text-[#a3c721]" : ""}>
              Subscriptions
            </NavLink>
            <NavLink to="/consultants" className={({isActive}) => isActive ? "text-[#a3c721]" : ""}>
              Consultants
            </NavLink>
             <NavLink to="/contacts" className={({isActive}) => isActive ? "text-[#a3c721]" : ""}>
              Contacts
            </NavLink>
          </Box>

          <Box className=' flex gap-4 items-center'>
            <Button variant='outlined'  onClick={() => navigate("/login")} sx={{
                color: "#c6ff00",
                borderColor: "#c6ff00",
                borderRadius: "12px",
                padding: "8px 30px",
                textTransform: "none",
                fontSize: "16px",
                "&:hover": {
                  borderColor: "#c6ff00",
                  backgroundColor: "rgba(198,255,0,0.1)"
              }}} 
                className='ml-5'>
              Login 
            </Button>

            <button className=' text-md font-semibold rounded-xl py-3 px-5 cursor-pointer active:scale-95'
            onClick={()=>navigate('/signup')}>
              30-Day Free Trial
            </button>

            <WbSunnyOutlinedIcon className='cursor-pointer'/>
          </Box>
        </Box>


        <Box
          sx={{ display: { xs: 'flex', lg: 'none' } }}
          className='items-center gap-4'>
          <img src={logo} alt="logo" className='h-18'/>
          <WbSunnyOutlinedIcon />
        </Box>

      </Box>

      <Drawer
        anchor='left'
        open={open}
        onClose={() => toogleDrawer(false)} 
        PaperProps={{
        sx: { width: 250 }}}>
        {navLink}
      </Drawer>
    </Box>
  )
}

export default Navbar
