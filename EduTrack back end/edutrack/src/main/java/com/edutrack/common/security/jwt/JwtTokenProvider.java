package com.edutrack.common.security.jwt;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
// import io.jsonwebtoken.SignatureAlgorithm; // Không cần thiết ở phiên bản mới
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Base64;
import java.util.Date;
import java.util.function.Function;

@Component
public class JwtTokenProvider {

    // Lấy các giá trị từ file application.properties
    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiration-ms}")
    private int jwtExpirationMs;

    private SecretKey getSigningKey() {
        // Phải đảm bảo secret đủ mạnh cho HS256
        // Đây là cách tạo key an toàn từ một chuỗi bí mật
        byte[] keyBytes = Base64.getDecoder().decode(jwtSecret);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    // Tạo token từ thông tin Authentication
    public String generateToken(Authentication authentication) {
        UserDetails userPrincipal = (UserDetails) authentication.getPrincipal();
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        return Jwts.builder()
                .subject(userPrincipal.getUsername()) // Sửa: setSubject -> subject
                .issuedAt(now)                      // Sửa: setIssuedAt -> issuedAt
                .expiration(expiryDate)             // Sửa: setExpiration -> expiration
                .signWith(getSigningKey())          // Sửa: Bỏ SignatureAlgorithm.HS256
                .compact();
    }

    // Lấy username từ token
    public String getUsernameFromToken(String token) {
        return getClaimFromToken(token, Claims::getSubject);
    }

    // Kiểm tra token có hợp lệ không
    public boolean validateToken(String token) {
        try {
            // Sửa: parserBuilder().setSigningKey(key) -> parser().verifyWith(key)
            Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token); // Sửa: parseClaimsJws -> parseSignedClaims
            return true;
        } catch (Exception ex) {
            // Token không hợp lệ (hết hạn, sai chữ ký, v.v.)
            return false;
        }
    }

    // Hàm helper để lấy thông tin từ token
    private <T> T getClaimFromToken(String token, Function<Claims, T> claimsResolver) {
        // Sửa: Giống như validateToken
        final Claims claims = Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token) // Sửa: parseClaimsJws -> parseSignedClaims
                .getPayload(); // Sửa: getBody -> getPayload
        return claimsResolver.apply(claims);
    }
}