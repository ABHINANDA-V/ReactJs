import React, { useEffect, useState } from 'react'

const UseStateHook = () => {
    const [count,setCount] = useState(0)
    useEffect(()=>{
        console.log("Count:",count)
    },[count])
    const increment = ()=>
    {
        setCount(count + 1)
    }
    const decrement = ()=>
    {
        setCount(count - 1)
    }
    const reset = ()=>
    {
        setCount(0)
    }
  return (
    <div>
        <h3>Counter:{count}</h3>
        <button onClick={increment}>ADD</button>
        <button onClick={decrement}>Substract</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default UseStateHook