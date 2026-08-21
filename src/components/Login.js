import React, { useState } from 'react'
import { Button, Card, Container, Form, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useSyllabus } from '../hooks/useSyllabus'

function Login() {
    const { login } = useSyllabus()
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()

        setError('')

        if (!email || !password) {
            setError('Please enter email and password.')
            return
        }

        const account = await login(email, password)

        if (!account) {
            setError('Invalid email or password.')
            return
        }

        if (account.status !== 'Active') {
            setError('Tài khoản đã bị khóa')
            return
        }

        // Save logged-in account
        localStorage.setItem('account', JSON.stringify(account))

        // Navigate based on role
        if (account.role === 'Lecturer') {
            navigate('/syllabus')
        } else if (account.role === 'Student') {
            navigate('/syllabus')
        }
    }

    return (
        <Container fluid>

            <Row>
                <Card
                    style={{
                        width: '500px',
                        padding: '50px',
                        margin: '10% auto 0'
                    }}
                >
                    <h2
                        style={{
                            textAlign: 'center',
                            color: 'red',
                            marginBottom: '30px'
                        }}
                    >
                        Sign In
                    </h2>

                    <Form onSubmit={handleLogin}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        {error && (
                            <div
                                style={{
                                    color: 'red',
                                    marginBottom: '15px'
                                }}
                            >
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-100"
                        >
                            Login
                        </Button>
                    </Form>
                </Card>
            </Row>
        </Container>
    )
}

export default Login