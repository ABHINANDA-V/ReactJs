import React from 'react'

const RemoveData = () => {
    const remove =  ()=>
    {
      localStorage.removeItem('name')
    }
    const clear = ()=>
    {
      localStorage.clear()
    }
  return (
    <div>
      <h3>Remove Data</h3>
      <button onClick={remove}>Remove</button>
      <button onClick={clear}>Clear</button>

    </div>
  )
}

export default RemoveData