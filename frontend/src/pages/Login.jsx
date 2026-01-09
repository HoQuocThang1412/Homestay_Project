import { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Alert, Container, Row, Col } from 'react-bootstrap';

const Login = () => {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await axiosClient.post('/login', form);
            localStorage.setItem('token', res.data.token);
            alert("Đăng nhập thành công!");
            
            // 1. Bỏ comment dòng này ra để dùng biến 'navigate' (hết lỗi 1)
            // Nếu chưa có trang chủ '/', nó vẫn chuyển hướng url, kệ nó
            navigate('/'); 
        } catch (err) {
            // 2. Thêm dòng này để dùng biến 'err' (hết lỗi 2)
            console.error("Lỗi đăng nhập:", err); 
            
            setError("Sai tài khoản hoặc mật khẩu!");
        }
    };

    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col md={6}>
                    <Card className="shadow">
                        <Card.Body>
                            <h2 className="text-center mb-4">Đăng Nhập</h2>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form onSubmit={handleLogin}>
                                <Form.Group className="mb-3" controlId="formUsername">
                                    <Form.Label>Tài khoản</Form.Label>
                                    <Form.Control 
                                        type="text" 
                                        placeholder="Nhập username" 
                                        onChange={e => setForm({...form, username: e.target.value})} 
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formPassword">
                                    <Form.Label>Mật khẩu</Form.Label>
                                    <Form.Control 
                                        type="password" 
                                        placeholder="Nhập password" 
                                        onChange={e => setForm({...form, password: e.target.value})} 
                                        required
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100 mt-3">
                                    Đăng Nhập
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;