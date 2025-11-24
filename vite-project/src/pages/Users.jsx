import React, { useEffect, useState } from 'react'
import { Container,Card,Row,Col } from 'react-bootstrap'

const Users = () => {
    const [users,setUser] = useState([])

    useEffect(()=>{
            const fetchUser = async ()=>
            {
                try
                {
                    const response = await fetch("/data.json");
                    const data = await response.json();
                    setUser(data);
                }
                catch(err)
                {
                    console.log(err);
                }

            }
            fetchUser()

             },[])
  return (
    <Container className='usercontainer'>
        <Row>
       
        <h2 className='userhead'>Users</h2>
        
        {users.map(user =>(
        <Col xs={12} sm={6} md={4} lg={3} className="mb-4">   
        <Card>
            <Card.Img variant="top" src={user.image} />
            <Card.Body>
                <Card.Title>User ID:{user.id}</Card.Title>
                <Card.Text>
                    <p><b>User Name: </b>{user.name}</p>
                    <p><b>Email: </b>{user.email}</p>
                </Card.Text>
            </Card.Body>
        </Card> 
         </Col>   
            
        )
           
        )}
        
    </Row>
    </Container>
  )
}

export default Users