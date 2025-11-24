import React from 'react'
import {Link} from 'react-router-dom'

const LinkComp = () => {
  return (
    <div>
        <Link to={'/'}>Home</Link>
        <Link to={'/greet'}>About</Link>
        <Link to={'/counter'}>Counter</Link>
    </div>
  )
}

export default LinkComp