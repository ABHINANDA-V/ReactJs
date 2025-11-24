import React from 'react'
import { useNavigate } from 'react-router-dom'

const UseNavigateHook = () => {

    const navigate = useNavigate()
    const GoToHome = () =>
    {
        navigate('/')

    }

  return (
    <div>
        <button onClick={GoToHome}>Go to Home Page</button>
    </div>
  )
}

export default UseNavigateHook