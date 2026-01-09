package com.homestay.user.service;

import com.homestay.user.dto.LoginRequest;
import com.homestay.user.dto.RegisterRequest;
import com.homestay.user.entity.User;
import com.homestay.user.repository.UserRepository;
import com.homestay.user.security.JwtUtil; // Nhớ import JwtUtil
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil; // Cần cái này để tạo Token

    // 1. Hàm Đăng Ký (Giữ nguyên)
    public User registerUser(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Lỗi: Username đã tồn tại!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Lỗi: Email đã được sử dụng!");
        }
        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setEmail(request.getEmail());
        newUser.setFullName(request.getFullName());
        newUser.setPhoneNumber(request.getPhoneNumber());
        newUser.setRole("USER");
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));
        return userRepository.save(newUser);
    }

    // 2. Hàm Đăng Nhập (BỔ SUNG CÁI NÀY ĐỂ HẾT LỖI)
    public String loginUser(LoginRequest request) {
        // Tìm user
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());
        
        // Nếu không có user -> Lỗi
        if (userOptional.isEmpty()) {
            throw new RuntimeException("Tài khoản không tồn tại!");
        }

        User user = userOptional.get();

        // So khớp mật khẩu
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Sai mật khẩu!");
        }

        // Tạo và trả về Token
        return jwtUtil.generateToken(user.getUsername());
    }
}