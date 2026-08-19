import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumb, Button, Card, Container, ListGroup } from 'react-bootstrap'
import { useCourse } from '../hooks/useCourse'

function CourseDetail() {
    const { id } = useParams()
    const { courses, updateCourse } = useCourse()
    const course = courses.find(item => String(item.id) === id)
    const [selectedQuestion, setSelectedQuestion] = useState(null)

    if (!course) {
        return (
            <Container className="py-4">
                <p className="text-muted">Course not found.</p>
                <Link to="/course">Back to courses</Link>
            </Container>
        )
    }

    const selectedClass = course.classes?.find(courseClass => courseClass.classId === selectedQuestion?.classId)
        || course.classes?.[0]

    const toggleClassStatus = (classId) => {
        const updatedCourse = {
            ...course,
            classes: course.classes.map(courseClass => courseClass.classId === classId
                ? { ...courseClass, status: courseClass.status === 'active' ? 'inactive' : 'active' }
                : courseClass),
        }
        updateCourse(updatedCourse)
    }

    const deleteQuestion = () => {
        if (!selectedQuestion) return
        if (!window.confirm('Delete this question?')) return

        const updatedCourse = {
            ...course,
            classes: course.classes.map(courseClass => courseClass.classId !== selectedQuestion.classId
                ? courseClass
                : {
                    ...courseClass,
                    slots: courseClass.slots.map(slot => slot.slotNumber !== selectedQuestion.slotNumber
                        ? slot
                        : { ...slot, questions: slot.questions.filter((_, index) => index !== selectedQuestion.questionIndex) }),
                }),
        }
        updateCourse(updatedCourse)
        setSelectedQuestion(null)
    }

    return (
        <Container className="py-4">
            <Breadcrumb>
                <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/course' }}>My Courses</Breadcrumb.Item>
                <Breadcrumb.Item active>{course.nameEn}</Breadcrumb.Item>
            </Breadcrumb>

            <Card className="mt-3 shadow-sm border-0" style={{ borderRadius: '20px' }}>
                <Card.Body>
                    <span className="badge bg-primary mb-2">{course.badge}</span>
                    <Card.Title>{course.code} - {course.nameEn}</Card.Title>
                    <Card.Text>{course.nameVi}</Card.Text>
                    <div className="d-flex gap-2 mb-3">
                        <Button as={Link} to="/course" variant="secondary">&larr; Back</Button>
                        <Button
                            variant="danger"
                            onClick={deleteQuestion}
                            disabled={!selectedQuestion}
                        >
                            Delete question
                        </Button>
                        <Button
                            variant={selectedClass?.status === 'active' ? 'success' : 'outline-secondary'}
                            onClick={() => selectedClass && toggleClassStatus(selectedClass.classId)}
                            disabled={!selectedClass}
                        >
                            {selectedClass?.status === 'active' ? 'OPEN' : 'CLOSE'}
                        </Button>
                        
                    </div>

                    <Card.Text><strong>Semester:</strong> {course.semester || 'N/A'}</Card.Text>
                    <Card.Subtitle className="mb-2">Classes and slots</Card.Subtitle>
                    {course.classes?.map(courseClass => (
                        <Card key={courseClass.classId} className="mb-3">
                            <Card.Header className="d-flex justify-content-between align-items-center">
                                <strong>{courseClass.name}</strong>
                                {/* <span className="text-muted small">{courseClass.status}</span> */}
                            </Card.Header>
                            <ListGroup variant="flush">
                                {courseClass.slots?.map(slot => (
                                    <ListGroup.Item key={slot.slotNumber}>
                                        <div className="fw-bold">Slot {slot.slotNumber}: {slot.title}</div>
                                        <div className="text-muted small">{slot.date} | {slot.time}</div>
                                        {slot.questions?.map((question, questionIndex) => {
                                            const isSelected = selectedQuestion?.classId === courseClass.classId
                                                && selectedQuestion.slotNumber === slot.slotNumber
                                                && selectedQuestion.questionIndex === questionIndex

                                            return (
                                            <div
                                                className={`mt-2 p-2 rounded ${isSelected ? 'bg-light border border-primary' : ''}`}
                                                key={`${slot.slotNumber}-${questionIndex}`}
                                                role="button"
                                                tabIndex={0}
                                                onClick={() => setSelectedQuestion({ classId: courseClass.classId, slotNumber: slot.slotNumber, questionIndex })}
                                                onKeyDown={(event) => {
                                                    if (event.key === 'Enter' || event.key === ' ') {
                                                        setSelectedQuestion({ classId: courseClass.classId, slotNumber: slot.slotNumber, questionIndex })
                                                    }
                                                }}
                                            >
                                                {question}
                                            </div>
                                            )
                                        })}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </Card>
                    ))}
                </Card.Body>
            </Card>
        </Container>
    )
}

export default CourseDetail