import React, { useState,useEffect } from 'react'

const UseEffectHookCounter = () => {
    const [count,setCount] = useState(0);

    useEffect(()=>
                        {
                            console.log("Count:",count);
                        },[count])
         
    const increment = ()=>
                {
                    setCount(count + 1);
                }
    const decrement = ()=>
                {
                    setCount(count - 1);
                }            
  return (
    <div>
        Count:{count}
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default UseEffectHookCounter