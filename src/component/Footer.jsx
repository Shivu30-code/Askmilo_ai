import { Box, Divider } from '@mui/material'
import React from 'react'
import logo from '../assets/Group.png'
import fb from '../assets/fb.svg'
import twt from '../assets/twt.svg'
import yt from '../assets/yt.svg'
import insta from '../assets/insta.svg'
import { Link, useLocation } from 'react-router-dom'
import { NavLink } from "react-router-dom";


const Footer = () => {
    const location = useLocation()
    const path = location.pathname;
  return (
    <>
    <Box className='ml-36 mt-20 '>
        <Box className='flex mb-5'>
            <Box className='justify-center'>
                <img className='h-10 mb-3 fot-logo' src={logo} alt="Askmilo logo"/>
                <span className='text-lg '>
                    Ask Milo - Your Expert Consultants At Your 
                    <br/>
                    Fingertips
                </span>
                <Box className='flex mt-4 gap-4 '>
                    <img src={fb} alt='fb'/>
                    <img src={twt} alt='Twiter'/>
                    <img src={yt} alt='Youtube'/>
                    <img src={insta} alt='Instagram'/>
                </Box>
            </Box>
            <Box className='flex gap-20'>
                <div className='ml-30 text-md font-semibold '>
                    <h3 className=''>Company Links</h3>
                    {/* <Link to='/' >Knowledge Base</Link><br/> */}
                    <NavLink to="/knowledge">
                        Knowledge Base
                    </NavLink><br/>
                    <Link to='/'>Blogs</Link><br/>
                    <NavLink to="/affiliate">
                        Affiliate Program
                    </NavLink><br/>
                </div>
                <div className='text-md font-semibold'>
                    <h3>Useful Links</h3>
                    <Link to='/'>Privacy Policy</Link><br/>
                    <Link to='/'>Terms of Services</Link><br/>
                    <Link to='/'>AI-Policy</Link><br/>
                    <Link to='/'>FAQs</Link><br/>
                    </div>
                <div className='text-md font-semibold'>
                    <h3>Contact Info</h3>
                    <a href='mailto:pal513990@gmail.com'>support@askmilo.ai</a>
                    <p>
                        Address: Texas,<br/> United States of<br/> America
                    </p>
                </div>
            </Box>
        </Box>
    </Box>
     <Divider className='mt-10 mb-8' />
            <p className='text-2xl text-center mt-3'>
                &copy; Ask Milo Pvt Ltd. All rights reserved 2026
            </p>    
    </>
  )
}

export default Footer
