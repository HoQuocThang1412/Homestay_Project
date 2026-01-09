import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap'; // Import component của Bootstrap
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      {/* Thanh menu (Navbar) xịn sò của Bootstrap */}
      <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="/">Homestay Manager</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="/register">Đăng Ký</Nav.Link>
              <Nav.Link href="/login">Đăng Nhập</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Nội dung trang web sẽ nằm gọn trong Container */}
      <Container>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Login />} /> {/* Mặc định vào trang login */}
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;