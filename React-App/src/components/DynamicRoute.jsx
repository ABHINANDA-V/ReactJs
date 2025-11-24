import React from 'react'
import { useParams } from 'react-router-dom'

const DynamicRoute = () => {
    const {id} = useParams()
  return (
    <div>DynamicRoute
        userid : {id}
    </div>
  )
}

export default DynamicRoute