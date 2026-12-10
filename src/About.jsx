import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import pizza from "./assets/abc.avif"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Mapdemp from './Mapdemp';
import CounterApp from './CounterApp';
import MessageApp from './MessageApp';
import Apidemo from './Apidemo';
const About = () => {

  const demo={
color:"red"
  };
  return (
    <>
<Apidemo/>
    <MessageApp/> 
<CounterApp/>
    <Mapdemp/>
      <Container>
<Row>
<Col sm={12} md={3}>

<Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={pizza} />
      <Card.Body>
        <Card.Title style={demo}>pizza</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Order now</Button>
      </Card.Body>
    </Card>
</Col>


<Col sm={12} md={3}>
<Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={pizza} />
      <Card.Body>
        <Card.Title style={demo}>pizza</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Order now</Button>
      </Card.Body>
    </Card>


</Col>


<Col sm={12} md={3}>
<Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={pizza} />
      <Card.Body>
        <Card.Title style={demo}>pizza</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Order now</Button>
      </Card.Body>
    </Card>

</Col>

<Col sm={12} md={3}>
<Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={pizza} />
      <Card.Body>
        <Card.Title style={demo}>pizza</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Order now</Button>
      </Card.Body>
    </Card>

</Col>
</Row>


      </Container>
    </>

    
  )
}

export default About
