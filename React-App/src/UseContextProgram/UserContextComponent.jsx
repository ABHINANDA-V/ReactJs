import React, { useContext } from 'react'

const UserContextComponent = () => {
    const username = useContext(userContext)
  return (
    <div>Name is:
      {username}
    </div>
  )
}

export default UserContextComponent