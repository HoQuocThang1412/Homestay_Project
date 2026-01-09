import { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Alert, Container, Row, Col } from 'react-bootstrap';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '', password: '', email: '', fullName: '', phoneNumber: ''
    });
    
    // Biến này dùng để lưu lỗi của từng trường (username lỗi gì, password lỗi gì...)
    const [errors, setErrors] = useState({});
    
    // Biến này để hiển thị lỗi chung từ Server (ví dụ: Username đã tồn tại)
    const [serverError, setServerError] = useState('');
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Khi người dùng gõ lại, tự động xóa lỗi đỏ đi cho đẹp
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    // --- HÀM KIỂM TRA LỖI (VALIDATION) ---
    const validateForm = () => {
        const newErrors = {};
        
        // 1. Kiểm tra Username
        if (!formData.username || formData.username.trim() === '') {
            newErrors.username = 'Vui lòng nhập tên đăng nhập!';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Tên đăng nhập phải có ít nhất 3 ký tự!';
        }

        // 2. Kiểm tra Password
        if (!formData.password) {
            newErrors.password = 'Vui lòng nhập mật khẩu!';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự!';
        }

        // 3. Kiểm tra Email
        if (!formData.email) {
            newErrors.email = 'Vui lòng nhập Email!';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email không hợp lệ (ví dụ: abc@gmail.com)!';
        }

        // 4. Kiểm tra Số điện thoại
        if (formData.phoneNumber && !/^[0-9]+$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Số điện thoại chỉ được chứa số!';
        } else if (formData.phoneNumber && formData.phoneNumber.length < 10) {
            newErrors.phoneNumber = 'Số điện thoại không hợp lệ!';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError('');
        
        // Gọi hàm kiểm tra lỗi trước khi gửi
        const formErrors = validateForm();
        
        // Nếu có lỗi (biến formErrors không rỗng) -> Hiện lỗi và DỪNG LẠI, không gửi server
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return; 
        }

        // Nếu không có lỗi thì mới gửi sang Java
        try {
            await axiosClient.post('/register', formData);
            alert("Đăng ký thành công! Chuyển sang đăng nhập.");
            navigate('/login');
        } catch (err) {
            // Lỗi từ Java trả về (ví dụ: Username đã tồn tại)
            console.error(err);
            setServerError(err.response?.data || "Có lỗi xảy ra từ hệ thống!");
        }
    };

    return (
        <Container>
            <Row className="justify-content-md-center" style={{ marginTop: '50px' }}>
                <Col md={8} lg={6}>
                    <Card className="shadow">
                        <Card.Body>
                            <h2 className="text-center mb-4">Đăng Ký Tài Khoản</h2>
                            
                            {/* Hiển thị lỗi chung từ Server (nếu có) */}
                            {serverError && <Alert variant="danger">{serverError}</Alert>}
                            
                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Username (*)</Form.Label>
                                            <Form.Control 
                                                name="username" 
                                                onChange={handleChange} 
                                                isInvalid={!!errors.username} // Nếu có lỗi thì viền đỏ
                                            />
                                            {/* Dòng thông báo đỏ đỏ bên dưới */}
                                            <Form.Control.Feedback type="invalid">
                                                {errors.username}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Password (*)</Form.Label>
                                            <Form.Control 
                                                name="password" 
                                                type="password" 
                                                onChange={handleChange} 
                                                isInvalid={!!errors.password}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.password}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email (*)</Form.Label>
                                    <Form.Control 
                                        name="email" 
                                        type="email" 
                                        onChange={handleChange} 
                                        isInvalid={!!errors.email}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Họ và Tên</Form.Label>
                                    <Form.Control 
                                        name="fullName" 
                                        onChange={handleChange} 
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Số điện thoại</Form.Label>
                                    <Form.Control 
                                        name="phoneNumber" 
                                        onChange={handleChange} 
                                        isInvalid={!!errors.phoneNumber}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.phoneNumber}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Button variant="success" type="submit" className="w-100 mt-3">
                                    Đăng Ký
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
export default Register;