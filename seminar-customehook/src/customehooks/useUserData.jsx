import React, { useEffect, useState } from 'react'

function useUserData() {
    const [users,setUsers] = useState([])

    useEffect(()=>{
            const userFetch = async ()=>
            {
                try
                {
                    const response = await fetch('/data.json')
                    const data = await response.json()
                    setUsers(data)

                }
                catch(err)
                {
                    console.log(err);
                }
               
            }
             userFetch()

             },[])
 
     return users;

}

export default useUserData


