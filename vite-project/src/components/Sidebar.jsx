import React from 'react';
import { Nav } from 'react-bootstrap';


const Sidebar = () => {
  return (
    <Nav defaultActiveKey="home" className="flex-column">
      <Nav.Link href="home" className='link'>HOME</Nav.Link>
      <Nav.Link href='user' className='link'>USER</Nav.Link>
      <Nav.Link href='contact' className='link'>CONTACT</Nav.Link>
    </Nav>
  )
}

export default Sidebar