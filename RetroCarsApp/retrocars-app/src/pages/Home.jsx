import React from 'react'
import "./Home.css"
import { Card, Container, Row,Col } from 'react-bootstrap'


const Home = () => {
  return (
    <div className='homeSection'>
    <Container className='d-flex justify-content-center'> 
     <Row className='w-100'>
        <Col xs={12} md={10} lg={8} xl={6}>
            <Card className='welcomeCard'>
            <Card.Body>
                <Card.Title className='welcomeTitle text-center'>Welcome to Retro Cars</Card.Title>
                <Card.Text className='welcomeText  text-center'>
                Your one-stop destination for classic automobiles and <br/>vintage accessories
                </Card.Text>
            </Card.Body>
            </Card>
            </Col>
        </Row>
    </Container>

    <Container>
         <Row>
            <Col xs={12} md={12} lg={6} xl={6}>
             <Card>
                <Card.Img variant="top" src="/images/redcar.jpeg" />
             </Card>
            </Col>

            <Col xs={12} md={12} lg={6} xl={6}>
             <Card>
                <Card.Img variant="top" src="/images/bluecar.jpeg" />
             </Card>
            </Col>
        </Row>
    </Container>


    </div>
  )
}

export default Home