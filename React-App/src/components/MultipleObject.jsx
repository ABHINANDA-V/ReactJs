import React from 'react'

const MultipleObject = () => {
    const users = [
                    {id:1,name:"Abhi"},
                    {id:2,name:"Anu"},
                    {id:3,name:"Aishu"},
                 ]
  return (
    <div>
        {users.map(user =>
            (
                <ul>
                    <li key={user.id}>{user.name}</li>
                   
                </ul>
            )
        )}
    </div>
  )
}

export default MultipleObject