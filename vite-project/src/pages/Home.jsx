import React from 'react'
import { Container,Card } from 'react-bootstrap'

const Home = () => {
  return (
   <Container className='homecontainer'>
     <Card className='homecard'>
        <h2 className='homehead'>Beautiful Monument!</h2>
      <Card.Img variant="top" src="/images/tajmahal.jpg" className='homeimage' />
      <Card.Body>
        <Card.Title className='cardtitle'>Tajmahal</Card.Title>
        <Card.Text className='cardtext'>
         The Taj Mahal is a beautiful monument in Agra, India. It was built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. Made of white marble, it is famous for its beauty, symmetry, and love story. It is also one of the Seven Wonders of the World.The Taj Mahal is not just a building — it is love written in marble. Shah Jahan built it as a tribute to his beloved wife Mumtaz Mahal, and even today it stands as a symbol of eternal love, glowing softly under the sky and reminding the world that love never dies.Under the golden light, the Taj Mahal glows like a dream — calm, graceful, and eternal. A masterpiece of love and art that leaves the heart quiet and the mind full.
        </Card.Text>
      </Card.Body>
    </Card>
   </Container>
  )
}

export default Home