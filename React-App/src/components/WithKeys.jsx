import React from 'react'

const WithKeys = () => {
     const userNames = ["Abhi","Anu","Achu","Ammu","Aishu","Vipi"]
  return (
    <div>
        {userNames.map((user,index) =>
            (
                <li key={index}>{user}</li>
            )
        )}
    </div>
  )
}

export default WithKeys