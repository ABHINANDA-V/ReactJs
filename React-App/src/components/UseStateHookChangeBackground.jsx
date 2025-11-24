import React, { useState } from 'react';

const UseStateHookChangeBackground = () => {
    const [bgColor,setBgColor] = useState('green');
    
        const changeColor = () => {
             setBgColor(
                bgColor === "green" ? "gray" : bgColor === "gray" ? "red" : bgColor === "red" ? "yellow" : "green"
                
             );
        }
    
      return (
        <div style={{backgroundColor: bgColor, height:'100px',width:'100%'}}>
            <h2 style={{textAlign:'center'}}>BackgroundColor:{bgColor}</h2>

            <button style={{margin:'10px 20px',border:'1px solid black',borderRadius:'10px',padding:'10px',fontSize:'20px'}} onClick={changeColor}>Change Color</button>
        </div>
      )
 
}

export default UseStateHookChangeBackground