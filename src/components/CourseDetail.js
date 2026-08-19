import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button, Card, Container, ListGroup } from 'react-bootstrap'
import { useCourse } from '../hooks/useCourse'

function CourseDetail() {
    const { id } = useParams()
    const { courses } = useCourse()
    const course = courses.find(item => String(item.id) === id)

    if (!course) {
        return (
            <Container className="py-4">
                <p className="text-muted">Course not found.</p>
                <Link to="/course">Back to courses</Link>
            </Container>
        )
    }

    return (
        <Container className="py-4">
            My Course &rarr; course name

            <Card className="mt-3 shadow-sm border-0" style={{ borderRadius: '20px' }}>
                <Card.Body>
                    <span className="badge bg-primary mb-2">{course.badge}</span>
                    <Card.Title>{course.code} - {course.nameEn}</Card.Title>
                    <Card.Text>{course.nameVi}</Card.Text>
                    <Button>
                        <Link to="/course" className="text-decoration-none text-dark">&larr; Back</Link>
                    </Button>

                    <Card.Text><strong>Semester:</strong> {course.semester || 'N/A'}</Card.Text>
                    <Card.Subtitle className="mb-2">Classes</Card.Subtitle>
                    <ListGroup>
                        {course.classes?.map(courseClass => (
                            <ListGroup.Item key={courseClass.classId}>
                                {courseClass.name} ({courseClass.status})
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </Card.Body>
            </Card>
        </Container>
    )
}
//display nav breadcrumb

export default CourseDetail