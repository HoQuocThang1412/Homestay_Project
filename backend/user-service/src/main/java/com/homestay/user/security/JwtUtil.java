package com.homestay.user.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    // Tạo khóa bí mật ngẫu nhiên đảm bảo an toàn (HS256)
    private static final Key SECRET_KEY = Keys.secretKeyFor(SignatureAlgorithm.HS256);
    
    // Thời gian hết hạn của Token: 86400000 ms = 1 ngày
    private static final long EXPIRATION_TIME = 86400000; 

    // Hàm tạo Token từ Username
    public String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username) // Lưu username vào token
                .setIssuedAt(new Date()) // Thời điểm tạo
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME)) // Thời điểm hết hạn
                .signWith(SECRET_KEY) // Ký tên bằng khóa bí mật
                .compact();
    }
}