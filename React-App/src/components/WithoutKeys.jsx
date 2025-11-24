import React from 'react'

const WithoutKeys = () => {
    const userNames = ["Abhi","Anu","Achu","Ammu","Aishu","Manu"]
  return (
    <div>
        {userNames.map(user =>
            (
                <ul>
                    <li>{user}</li>
                </ul>
            )
        )}
    </div>
  )
}

export default WithoutKeys