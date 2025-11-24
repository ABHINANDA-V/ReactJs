//Fetching From fake json data from a site
import React, { useEffect, useState } from 'react'

const UseEffectApi = () => {
    const [ state,setState ] = useState([])
    console.log(state,"dataaaaa")

    useEffect(()=>
            {
                const fetchUsers = async ()=>{
                    try
                    {
                        const response = await fetch("https://jsonplaceholder.typicode.com/users");
                        console.log(response);
                        const data = await response.json()
                        setState(data);
                        console.log(data);
                    }
                    catch(err){
                        console.log(err);
                    }
                     
                }
                 fetchUsers()
              
            },[])

  return (
    <div>
        <h2>Users</h2>
       
       {state.map(user=>(
        <ul key={user.id}>
          <h3>{user.id}</h3>
          <li>{user.name}</li>
          <li>{user.username}</li>
          <li>{user.email}</li>
          <li>Street:{user.address["street"]}</li>
          <li>Suit:{user.address["suite"]}</li>
          <li>City:{user.address.city}</li>
          <li>Phone:{user.phone}</li>
        </ul>

       ))}

    </div>
  )
}

export default UseEffectApi
 //React keys means unique identifer.Which is used to identify each element.


//Fetch json data from created json file
// import React, { useEffect, useState } from 'react'

// const UseEffectApi = () => {
//   const [state,setState] = useState([])

//   useEffect(()=>{
//     const userFetch = async ()=>
//               {
//                 try
//                 {
//                   const response = await fetch("/data.json");
//                   const data = await response.json();
//                   setState(data);

//                 }
//                 catch(err)
//                 {
//                   console.log(err);
//                 }
//               }
//               userFetch()

//         },[])
//   return (
//     <div>
//     <h1>Users</h1>
//     {
//       state.map(user =>
//       (
//         <ul>
//           <li>{user.id}</li>
//            <li>{user.name}</li>
//             <li>{user.email}</li>
//              <li><img src={user.image}/></li>
              
//         </ul>

//       )
//       )
//     }
//     </div>
//   )
// }

// export default UseEffectApi