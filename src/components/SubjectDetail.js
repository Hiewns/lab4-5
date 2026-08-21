import React from 'react'
import { Button, Card, Col, Container, Form, Nav, Navbar, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

function SubjectDetail() {
        const navigate = useNavigate()
    
  return (
    <Container fluid>
        <Row>
                <Navbar>
                    <Navbar.Brand>
                        <h2>Subject Detail Mângement</h2>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="main-navbar" />
                    <Navbar.Collapse id="main-navbar">
                        <Nav className="ms-auto">
                            <Nav.Item>
                                <Button onClick={() => navigate('/syllabus')}>Back to list</Button>
                            </Nav.Item>
                        </Nav>
                    </Navbar.Collapse>
                </Navbar>
                <hr />
            </Row>
            <Row>
                <Card style={{width:'500px', marginLeft:'650px', padding:'20px'}}>
                    <Card.Title>Subject Information</Card.Title>
                    <Card.Text><strong>Code</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Name</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Curriculum</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Semester</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Credits</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Pre-requisites (cách nhau bởi dấu phẩy)</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Card.Text><strong>Description</strong></Card.Text>
                    <Form.Control value={'s'}></Form.Control>
                    <Row style={{marginTop:'10px'}}>
                    <Col md={10}>
                    <Button>Edit</Button>
                    </Col>
                    <Col md={2}>
                    <Button>Delete</Button>
                    </Col>
                    </Row>
                </Card>
            </Row>
    </Container>
  )
}

export default SubjectDetail
