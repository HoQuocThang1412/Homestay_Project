package com.homestay.user.controller;

import com.homestay.user.dto.LoginRequest;
import com.homestay.user.dto.LoginResponse;
import com.homestay.user.dto.RegisterRequest;
import com.homestay.user.entity.User;
import com.homestay.user.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
// 👇 Quan trọng: Cho phép đúng cái port React (5173 hoặc 5174) gọi vào
// Nếu web ông đang chạy port 5174 thì sửa số bên dưới thành 5174 nhé
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    // === 1. ĐĂNG KÝ ===
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        try {
            User createdUser = userService.registerUser(request);
            return ResponseEntity.ok("Đăng ký thành công user: " + createdUser.getUsername());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // === 2. ĐĂNG NHẬP (Lúc nãy ông thiếu cái này nên không login được) ===
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            // Gọi service lấy token
            String token = userService.loginUser(request);
            // Trả về token cho React lưu
            return ResponseEntity.ok(new LoginResponse(token, request.getUsername()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}