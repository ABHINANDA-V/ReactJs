import React, { useState } from 'react'
import axios from 'axios';

const PostData = () => {
    const [id,setId] = useState("");
    const [message,setMessage] = useState("")
    const deleteUser = async  (e)=>
    {
        e.preventDefault();
        try
        {
            const response = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
            console.log(response.data)
            setMessage("Successfully deleted",response.data)

        }
        catch(err)
        {
            console.log("Error Deleting the data")
            setMessage("Error Deleting")
        }
    }
  return (
    <div>
        <form onSubmit={deleteUser}>
            ID:<input type='text' onChange={(e)=>setId(e.target.value)} value={id}/>
            <button type='submit'>Submit</button>
            <p>{message}</p>
        </form>
    </div>
  )
}

export default PostData