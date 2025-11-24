import React from 'react'
import NavBar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <NavBar/>
        <div style={{display:'flex'}}>
            <div>
                <Sidebar/>
            </div>
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}

export default Layout