package com.edutrack.auth;

import com.edutrack.user.Role;
import com.edutrack.user.RoleRepository;
import com.edutrack.user.User;
import com.edutrack.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    // Logic đăng ký (Luồng 3)
    public User registerStudent(RegisterRequest request) {
        // 1. Kiểm tra username hoặc email đã tồn tại chưa
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Lỗi: Username đã tồn tại!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Lỗi: Email đã tồn tại!");
        }

        // 2. Lấy Role "STUDENT" (chúng ta đã seed data nên
        // không cần .orElseThrow)
        Role studentRole = roleRepository.findByName("STUDENT")
                .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy vai trò STUDENT."));

        // 3. Tạo User mới
        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setFullName(request.getFullName());
        newUser.setEmail(request.getEmail());

        // 4. Mã hóa mật khẩu
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));

        // 5. Gán vai trò
        newUser.setRole(studentRole);

        // 6. Lưu vào DB
        return userRepository.save(newUser);
    }
}