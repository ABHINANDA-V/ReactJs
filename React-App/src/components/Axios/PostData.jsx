import axios from 'axios'
import React, { useState } from 'react'

const PostData = () => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [message,setMessage] = useState('')

    const handleSubmit = async(e)=>{
        e.preventDefault()
        const userData = {
            name:name,
            email:email
              }
          try
          {
            const response = await axios.post('https://jsonplaceholder.typicode.com/users',userData) 
            console.log(response.data);
            setMessage('User Submitted Successfully');
          }
          catch(err)
          {
            console.log(err)
            setMessage("Error Submitting User")

          }    

             }


  return (
    <div>
        <form onSubmit={handleSubmit}>
            Name:<input type='text' onChange={(e)=>setName(e.target.value)} value={name}/><br/>
            Email:<input type='email' onChange={(e)=>setEmail(e.target.value)} value={email}/><br/>
            <button type='submit'>Submit</button>
            <p>{message}</p>
        </form>
    </div>
  )
}

export default PostData