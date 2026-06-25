import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import Subscribe from '../component/Subscribe'
import Knowledge from '../component/Knowledge'

const MainLayout = () => {
  return (
    <>
      <Navbar/>
      <Outlet/>
      <Subscribe/>
      <Footer/>
      
      
    </>
  )
}

export default MainLayout