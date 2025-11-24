
import React, { useState } from 'react'

const UseStateHookDisplay = () => {
    const [display,setDisplay] = useState(" ");

    const MakeDisplay = (e) => {
        setDisplay(e.target.value);
    }

  return (
    <div>
        <input type="text" style={{width:'200px',height:'35px',margin:'10px 20px',borderRadius:'10px'}} onChange={MakeDisplay} />
        <div style={{padding:'20px',color:'green',fontSize:'20px'}}>{display}</div>
       
    </div>
  )
}

export default UseStateHookDisplay

