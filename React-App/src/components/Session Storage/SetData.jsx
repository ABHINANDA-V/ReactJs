import React from 'react'

const SetData = () => {
    const addItem = ()=>
    {
        sessionStorage.setItem("name","Abhi");
        sessionStorage.setItem("email","abhinandav96@gmail.com");
        sessionStorage.setItem("age",29)
    }
  return (
    <div>
        <button onClick={addItem}>Add Item</button>
    </div>
  )
}

export default SetData