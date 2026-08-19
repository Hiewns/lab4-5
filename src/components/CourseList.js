import React, { useEffect, useMemo, useState } from 'react'
import { useCourse } from '../hooks/useCourse'
import { Link, NavLink } from 'react-router-dom'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'

function CourseList() {

    const { courses, refreshCourses } = useCourse()
    const [courseList, setCourseList] = useState(courses || [])

    const [selectedSemester, setSelectedSemester] = useState('')
    const [searchText, setSearchText] = useState('')
    const [isRefreshing, setIsRefreshing] = useState(false)

    useEffect(() => {
        setCourseList(courses || [])
    }, [courses])

    const semesters = useMemo(() => (
        [...new Set(courseList.map(course => course.semester).filter(Boolean))]
    ), [courseList])

    const filteredCourses = useMemo(() => {
        const query = searchText.trim().toLowerCase()

        return courseList.filter(course => {
            const matchesSemester = !selectedSemester || course.semester === selectedSemester
            const matchesSearch = !query || [course.code, course.nameEn, course.nameVi]
                .filter(Boolean)
                .some(value => value.toLowerCase().includes(query))

            return matchesSemester && matchesSearch
        })
    }, [courseList, searchText, selectedSemester])

    const handleRefresh = async () => {
        setIsRefreshing(true)
        await refreshCourses()
        setIsRefreshing(false)
    }

    return (
        <Container fluid>
            <Row>
                <Col md={5}>
                    <Card className="mt-3" style={{ padding: '10px', borderRadius: '24px' }}>
                        <Row>
                            {['Courses', 'Projects', 'Review', 'Title Confirmation', 'Reference'].map(label => (
                                <Col md={label === 'Title Confirmation' ? 4 : 2} key={label} className="text-center">
                                    <NavLink
                                        to={label === 'Courses' ? '/course' : '#'}
                                        className={({ isActive }) => `text-decoration-none text-dark ${isActive ? 'fw-bold text-primary' : 'text-secondary'}`}
                                    >
                                        {label}
                                    </NavLink>
                                </Col>
                            ))}
                        </Row>
                    </Card>
                </Col>
            </Row>
            <p style={{marginTop:'20px'}}>Welcome back Lecturer</p>
            <Row>
                <Col md={9}>
                    <h2>My Courses</h2>
                </Col>

                <Col md={2} style={{marginLeft:''}}>
                    <Form.Label>Semester</Form.Label>
                    <Form.Select
                        value={selectedSemester}
                        onChange={(e) => setSelectedSemester(e.target.value)}
                    >
                        <option value="">All semesters</option>
                        {semesters.map(semester => (
                            <option value={semester} key={semester}>{semester}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={1} style={{ marginTop: '30px' }}>
                    <Button onClick={handleRefresh} disabled={isRefreshing}>
                        {isRefreshing ? 'Loading' : 'Refresh'}
                    </Button>
                </Col>
            </Row>

            <Row className="align-items-center mb-3">
                <Col md={3}>
                    <Form>
                        <Form.Control
                            placeholder="Search courses"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </Form>
                </Col>
                <Col md={8} className="text-md-end mt-2 mt-md-0">
                    <span className="text-muted">{filteredCourses.length} courses found</span>
                </Col>
            </Row>

            <Row>
                {filteredCourses.map(course => (
                    <Col md={3} key={course.id} className="mb-3">
                        <Card as={Link} to={`/detail/${course.id}`} className="h-100 text-decoration-none text-dark shadow-sm">
                            <Card.Body>
                                <Row>
                                    <Col md={9}>
                                        <span className="badge bg-primary">{course.badge}</span>
                                    </Col>
                                    <Col md={3}>
                                        <div style={{marginLeft:'18px'}}>{course.category}</div>
                                    </Col>
                                </Row>
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <Card.Text>{course.code}</Card.Text>
                                </div>
                                <Card.Title className="mb-2 text-muted">
                                    {course.nameEn}
                                </Card.Title>
                                <Card.Text>{course.nameVi}</Card.Text>
                            </Card.Body>
                            <Card.Footer>
                                <span className="text-primary text-dark">Get Started</span>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
                
                {!filteredCourses.length && (
                    <Col>
                        <p className="text-muted">No courses found.</p>
                    </Col>
                )}
            </Row>
        </Container>
    )
}

export default CourseList
