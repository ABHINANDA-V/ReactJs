import React from 'react'
import "./NavBar.css"
import { Link, Outlet } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='main'>
        <div className='navbar'>
            <p className='logo'>Logo</p>
            <div className='links'>
                <Link className='link' to={'greet'}>Home</Link>
                <Link className='link' to={'counterclass'}>Contact</Link>
                <Link className='link' to={'greetFunction'}>About</Link>
            </div>
        </div>
        <Outlet/>

    </div>
  )
}

export default NavBar