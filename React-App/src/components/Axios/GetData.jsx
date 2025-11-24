import React, { useEffect, useState } from 'react'
import axios from 'axios'

const GetData = () => {
    const [users,setUsers] = useState([])
    
    useEffect(()=>{
        const fetchUser = async ()=>
        {
            try
            {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                console.log(response.data);
                setUsers(response.data);   

            }
            catch(err)
            {
                console.log(err)
            }
        }
        fetchUser()

          },[])
  return (
    <div>
        {
            users.map(user =>(
                <ul key={user.id}>
                    <li>id:{user.id}</li>
                     <li>name:{user.name}</li>
                      <li>email:{user.email}</li>
                </ul>
            ))
        }
    </div>
  )
}

export default GetData
