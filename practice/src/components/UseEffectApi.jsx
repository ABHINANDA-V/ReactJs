import React, { useEffect, useState } from 'react'

const UseEffectApi = () => {
    const [users,setUsers] = useState([])

    useEffect(()=>{
        const fetchUser = async ()=>
                    {
                        try
                        {
                            const response = await fetch("https://jsonplaceholder.typicode.com/users")
                            const data = await response.json()
                            setUsers(data)

                        }
                        catch(err)
                        {
                            console.log(err)
                        }
                        return users;

                    }
                    fetchUser()

             },[])

  return (
    <div>
        <h1>Users</h1>
        {users.map(user =>
            (
                <ul>
                    <li>Name:{user.name}</li>
                </ul>
            )
        )}
    </div>
  )
}

export default UseEffectApi