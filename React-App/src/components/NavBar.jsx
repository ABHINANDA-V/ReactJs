import React from 'react'
import './NavBar.css'
import {Link,Outlet} from 'react-router-dom'

const NavBar = () => {
  return (
    <div className="main">
    <div className="navbar">
        <p className="logo" style={{color:'#fdfd'}}>Logo</p>
    <div className="linkclass">
        {/* <Link class="links">Home</Link>
        <Link class="links">About</Link>
        <Link class="links">Contact</Link> */}
        <Link className="link" to={'greet'}>Home</Link>
        <Link className="link" to={'counter'}>About</Link>
        <Link className="link" to={'link'}>Contact</Link>   
    </div>
    </div>
     <Outlet/>
    </div>
  )
}

export default NavBar