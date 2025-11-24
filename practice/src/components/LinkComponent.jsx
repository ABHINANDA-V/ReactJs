import React from 'react'
import { Link } from 'react-router-dom'

const LinkComponent = () => {
  return (
    <div>
        <Link to="/greet">Home</Link>
        <Link to="/counterclass">About</Link>
        <Link to="/greetFunction">Contact</Link>
    </div>
  )
}

export default LinkComponent