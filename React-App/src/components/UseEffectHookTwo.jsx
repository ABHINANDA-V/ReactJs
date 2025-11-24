import React, { useState,useEffect } from 'react'

const UseEffectHookTwo = () => {
    const [ name,setName ] = useState("Anu")

     useEffect(()=>
                    {
                        console.log("Name:",name);
                    },[name])
     
  return (
    <div>
        {name}
        <button onClick={()=>{setName("Ammu")}}>Change</button>
        </div>
  )
}

export default UseEffectHookTwo