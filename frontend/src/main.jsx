import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// import './index.css' // <-- Tạm thời khóa dòng này lại hoặc xóa đi
import 'bootstrap/dist/css/bootstrap.min.css'; // <-- THÊM DÒNG NÀY

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)