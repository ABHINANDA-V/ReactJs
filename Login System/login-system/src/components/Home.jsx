import React, { useEffect, useState } from 'react'

const Home = () => {
    const [user,setUser] = useState("");

    useEffect(()=>
            {
             const logged = JSON.parse(localStorage.getItem("loggedUser"));
             setUser(logged);  
            },[]);

   
  return (
    <div>
        <h1 style={{color:"green",fontFamily:"cursive",fontWeight:"bold",textAlign:"center",marginTop:"100px"}}>Welcome,{user?.name}</h1>
    </div>
  )
}

export default Home