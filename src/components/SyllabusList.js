import React, { useEffect, useMemo, useState } from 'react'
import { Button, Col, Container, Form, Nav, Navbar, Row, Table } from 'react-bootstrap'
import { useSyllabus } from '../hooks/useSyllabus'
import { Link, NavLink, useNavigate } from 'react-router-dom'


function SyllabusList() {
    const { subjects} = useSyllabus()
    const [subjectList, setSubjectList] = useState(subjects || [])

    const [searchText, setSearchText] = useState('')
    const [selectedCode, setSelectedCode] = useState('');

    const navigate = useNavigate()

    useEffect(() => {
        setSubjectList(subjects || [])
    }, [subjects])

    const codes = useMemo(() => (
            [...new Set(subjectList.map(s => s.code).filter(Boolean))]
        ), [subjectList])

    const filteredSubjects = useMemo(() => {
        const query = searchText.trim().toLowerCase()

        return subjectList.filter(s => {
            const matchesCode = !selectedCode || s.code === selectedCode
            const matchesSearch = !query || [s.name, s.code, s.curriculum]
                .filter(Boolean)
                .some(value => value.toLowerCase().includes(query))

            return matchesSearch && matchesCode
        })
    }, [subjectList, searchText, selectedCode])
    return (
        <Container fluid>
            <Row>
                <Navbar>
                    <Navbar.Brand>
                        <h2>FPT Education Learning Materials Portal</h2>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="main-navbar" />
                    <Navbar.Collapse id="main-navbar">
                        <Nav className="ms-auto">
                            <Nav.Item>Hello Ms Loan Do (Lecturer)</Nav.Item>
                            <Nav.Item>
                                <Button onClick={() => navigate('/login')}>Logout</Button>
                            </Nav.Item>
                        </Nav>
                    </Navbar.Collapse>
                </Navbar>
                <hr />
            </Row>
            <div style={{ padding: '20px 100px' }}>
                <h2>Syllabus Management</h2>
                <Row>
                    <Col md={1}>Search by:  </Col>
                    <Col style={{ display: 'flex' }} md={2}>
                        <Form.Select value={selectedCode}
                        onChange={(e) => setSelectedCode(e.target.value)}>
                            <option value={""}>Code</option>
                            {codes.map(c => (
                            <option value={c} key={c}>{c}</option>
                        ))}
                        </Form.Select>
                    </Col>
                    <Col md={3}>
                        <Form>
                            <Form.Control
                                placeholder="Enter keyword"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        </Form>
                        
                    </Col>
                    <Col md={1}>
                    <Button>Search</Button>
                    </Col>
                </Row>
                <Row>
                    <h4 style={{marginTop:'30px'}}>Subject List</h4>
                    <Table bordered>
                        <thead>
                            <tr style={{backgroundColor:''}}>
                                <th>Code</th>
                                <th>Name</th>
                                <th>Curriculum</th>
                                <th>Semester</th>
                                <th>Credits</th>
                                <th>Pre-requisites</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                filteredSubjects.map(s => (
                                    <tr key={s.code}>
                                        <td onClick={() => navigate(`/subject/${s.id}`)}>{s.code}</td>
                                        <td>{s.name}</td>
                                        <td>{s.curriculum}</td>
                                        <td>{s.semester}</td>
                                        <td>{s.credits}</td>
                                        <td>{s.preRequisites === "" ? "None" : s.preRequisites}</td>
                                        <td>{s.description}</td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </Table>
                </Row>
            </div>
        </Container>
    )
}

export default SyllabusList
