import React from 'react'
import { Outlet } from 'react-router-dom'

const Nested = () => {
  return (
    <div>Nested
        <Outlet/>
    </div>
  )
}

export default Nested