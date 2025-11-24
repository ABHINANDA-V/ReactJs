import React, { useCallback ,useState } from 'react'

const name = new Set()
function UseCallBack()
        {
            const [count,setCount] = useState(0);
            console.log(count)
  //Without usecallback
//   const increase = ()=>
//         {
//             setCount(count +1);
//         }
//  const decrease =  ()=>
//     {
//         setCount(count - 1)
//     }  
    
 //With usecallback
 const increase = useCallback(()=>{setCount(count + 1)},[count])  
 const decrease = useCallback(()=>{setCount(count - 1)},[count]) 

 name.add(increase)
 name.add(decrease)

 console.log(name)

 return
 (
    <>
    <div>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <p>Count:{count}</p>

    </div>
    </>

 );
}
export default UseCallBack

