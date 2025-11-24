// import React, {useEffect,useState} from "react";

// const SimpleLayout = () =>
// {
//     const [text,setText] = useState("Before Layout");

//     useEffect(()=>{
//         setText("After Layout");

//             },[]);
//       return <h1>{text}</h1>      
// }
// export default SimpleLayout

import React, {useLayoutEffect,useState} from "react";

const SimpleLayout = () =>
{
    const [text,setText] = useState("Before Layout");

    useLayoutEffect(()=>{
        setText("After Layout");

            },[]);
      return <h1>{text}</h1>      
}
export default SimpleLayout
