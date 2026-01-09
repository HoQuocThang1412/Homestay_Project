package com.homestay.user.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor // Quan trọng: Tự tạo hàm khởi tạo (Constructor) để Controller dùng được
public class LoginResponse {
    private String token;
    private String username;
}