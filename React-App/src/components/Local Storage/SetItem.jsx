import React from 'react'

const SetItem = () => {
    const addItem = ()=> {
        localStorage.setItem('name',"Anu")
        localStorage.setItem('email','abhinandav96@gmail.com')
         localStorage.setItem('age',12)
          localStorage.setItem('place','Kakkodi')

                }
  return (
    <div>
        <h3>setItem</h3>
        <button onClick={addItem}>ADD ITEM</button>

    </div>
  )
}

export default SetItem