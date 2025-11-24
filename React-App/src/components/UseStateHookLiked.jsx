import React, { useState } from 'react'

const UseStateHookLiked = () => {
    const [liked,setLiked] = useState(false);

    const MakeLike = () => {
        setLiked(!liked);
    }

  return (
    <div>
        <button style={{margin:'10px 20px',border:'1px solid black',borderRadius:'10px',padding:'10px',fontSize:'20px'}} onClick={MakeLike}>{ liked ? "💖 Liked" : "🤍 Like" }</button>
    </div>
  )
}

export default UseStateHookLiked



