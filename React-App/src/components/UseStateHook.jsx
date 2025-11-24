import React ,{ useState } from "react";

//syntax
//const [currentValue , UpdateValue] =useState(' ')

const UseStateHook = () => {
    const [count,setCount] =useState(0)
    const Add = ()=>
            {
                setCount(count +1)
                
            } 
     const Minus = ()=>
                    {
                        setCount(count -1)
                    } 
     const Reset = ()=>
                {
                    setCount(0)
                }                

  return (
    <div>
        Count:{count}<br/>
        <button onClick={Add}>ADD</button>
        <button onClick={Minus}>Minus</button>
        <button onClick={Reset}>Reset</button>
    </div>
  )
}

export default UseStateHook