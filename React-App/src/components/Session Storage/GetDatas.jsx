import React, { useEffect, useState } from 'react'

const GetDatas = () => {
    const [item,setItem] = useState("")

    useEffect(()=>{
        const gettingData = sessionStorage.getItem("email")
        setItem(gettingData)

    },[])

  return (
    <div>
        { item ? <h3>Email:{item}</h3> : <h3>Email not Found</h3>}
           
        

    </div>
  )
}

export default GetDatas