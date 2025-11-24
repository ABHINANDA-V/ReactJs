import React, { useEffect, useState } from 'react'

const GetItem = () => {
    const [item,SetItem] = useState('')
  
   useEffect(()=>{
            const GetData = localStorage.getItem('email')
            console.log(GetData)

            SetItem(GetData)
             },[])
  return (
    <div>
        {item ? <h4>Email:{item}</h4> : <h4>Email not found</h4>}        
    </div>
  )
}

export default GetItem