import React, { useEffect, useState } from 'react'

const UseEffectCounter = () => {
    const [name,setName] = useState("Anu")
 useEffect(()=>{
    console.log("Name:",name)
 },[name])
    
  return (
    <div>
        <h3>Name:{name}</h3>
        <button onClick={()=>setName("Vipi")}>Change</button>
    </div>
  )
}

export default UseEffectCounter