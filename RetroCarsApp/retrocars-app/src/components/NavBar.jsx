import React from 'react'
import "./NavBar.css";
import { Navbar,Container,Nav } from 'react-bootstrap'

const NavBar = () => {
  return (
    <div>
        <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand href="#home" className='brandName'>RETRO CARS</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="home" className='navLink'>Home</Nav.Link>
            <Nav.Link href="about" className='navLink'>About</Nav.Link>
             <Nav.Link href="contact" className='navLink'>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    </div>
  )
}

export default NavBar