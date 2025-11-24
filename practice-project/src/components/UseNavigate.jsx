import React from 'react'

const UseNavigate = () => {
  const usernames=["Abhi","Anu","Manu","Sonu"]
  return (
    <div>
      {usernames.map((user,index) =>
        (
          <ul>
            <li>index:{index},Name:{user}</li>
          </ul>
        )
      )}

    </div>
  )
}

export default UseNavigate