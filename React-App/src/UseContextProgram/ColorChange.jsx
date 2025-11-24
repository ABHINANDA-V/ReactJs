import React, { useState } from 'react'

const ColorChange = () => {
        const [color, setColor] = useState("blue");
        const handleClick = () => {
        setColor(
            color === "blue"
            ? "green"
            : color === "green"
            ? "red"
            : color === "red"
            ? "yellow"
            : "blue"
        );
     };
  return (
    <div style={{
        height: '100px',
        width: '100%',
        paddingTop: '10px',
        backgroundColor: color
        }}>
      <h2 style={{
        textAlign: 'center'
      }}>Background Color : {color}</h2>
      <button onClick={handleClick} style={{
        borderRadius: '10px',
        fontFamily: 'cursive',
        marginLeft: '10px'
      }}>Change Color</button>
    </div>
  )
}

export default ColorChange