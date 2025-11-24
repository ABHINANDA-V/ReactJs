import axios from 'axios'
import React, { useState } from 'react'

const UpdateData = () => {
        const [userid,setUserId] = useState('')
         const [newName,setNewName] = useState('')
        const [newEmail,setNewEmail] = useState('')
        const [message,setMessage] = useState('')

    const handleUpdate = async  (e)=>
        {
            e.preventDefault()
            const updateData ={
                id:userid,
                name:newName,
                email:newEmail
            }
            try
            {
                const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${userid}`,updateData)
                console.log(response.data);
                setMessage("User updated Successfully")

            }
            catch(err)
            {
                console.log(err);
                setMessage("Error Updating User")

            }

        }    
    
  return (
    <div>
        <h1>UserData</h1>
         <form onSubmit={handleUpdate}>
            <input type='text' placeholder='Enter UserId' onChange={(e)=>setUserId(e.target.value)} value={userid}/><br/>
            <input type='text' placeholder='Enter New Name' onChange={(e)=>setNewName(e.target.value)} value={newName}/><br/>
            <input type='email' placeholder='Enter new Email' onChange={(e)=>setNewEmail(e.target.value)} value={newEmail}/><br/>
            <button type='submit'>Submit</button>
            <p>{message}</p>
        </form>
    </div>
  )
}

export default UpdateData