import axios from 'axios';
import React, { useState } from 'react'

const DeleteData = () => {
    const [userId,setUserId] = useState('');
    const [message,setMessage] = useState('');
    const handleDelete = async(e) =>{
        e.preventDefault()
                try
                {
                    const response = await axios.delete(`https://jsonplaceholder.typicode.com/users/${userId}`);
                    console.log(response.data)
                    setMessage("User Deleted Successfully")

                }
                catch(err)
                {
                    console.log(err);
                    setMessage("Error Deleting the User")

                }

            }

  return (
    <div>
        <form onSubmit={handleDelete} >
            <input type='text' placeholder='Enter your Id' value={userId} onChange={(e)=>setUserId(e.target.value)}/>
            <button type='submit'>Delete</button>
            <p>{message}</p>
        </form>
    </div>
  )
}

export default DeleteData