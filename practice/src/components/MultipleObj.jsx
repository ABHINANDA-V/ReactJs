import React from 'react'

const MultipleObj = () => {
    const users =[
        {name:"abhi",age:23},
        {name:"Anu",age:27},
        {name:"Anju",age:34},
        {name:"Sonu",age:90}
    ]
  return (
    <div>
        {users.map(user =>
           (
            <ul>
                <li>Name:{user.name} Age:{user.age} </li>
            </ul>
           )
        )}
    </div>
  )
}

export default MultipleObj