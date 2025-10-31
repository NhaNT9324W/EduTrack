package com.edutrack.util;

import com.edutrack.user.Role;
import com.edutrack.user.RoleRepository;
import com.edutrack.user.User;
import com.edutrack.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor // Tự động inject (DI) các dependency đã khai báo final
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder; // Inject bean từ SecurityConfig

    @Override
    public void run(String... args) throws Exception {
        // 1. Tạo các Role (Vai trò)
        if (roleRepository.count() == 0) {
            Role adminRole = new Role(null, "ADMIN");
            Role teacherRole = new Role(null, "TEACHER");
            Role studentRole = new Role(null, "STUDENT");
            roleRepository.saveAll(List.of(adminRole, teacherRole, studentRole));
        }

        // 2. Tạo User mẫu (theo yêu cầu data tiếng Việt)
        if (userRepository.count() == 0) {
            // Lấy các role từ DB
            Role adminRole = roleRepository.findByName("ADMIN")
                    .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy Role ADMIN"));

            Role teacherRole = roleRepository.findByName("TEACHER")
                    .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy Role TEACHER"));

            Role studentRole = roleRepository.findByName("STUDENT")
                    .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy Role STUDENT"));

            // Mật khẩu cho tất cả user mẫu là "123"
            String commonPassword = passwordEncoder.encode("123");

            // Tạo Admin
            User admin = new User(
                    null,
                    "admin",
                    commonPassword,
                    "Quản Trị Viên",
                    "admin@edutrack.com",
                    adminRole
            );

            // Tạo Teacher
            User teacher = new User(
                    null,
                    "teacher",
                    commonPassword,
                    "Nguyễn Văn Giáo Viên",
                    "teacher@edutrack.com",
                    teacherRole
            );

            // Tạo Student
            User student = new User(
                    null,
                    "student",
                    commonPassword,
                    "Trần Thị Học Viên",
                    "student@edutrack.com",
                    studentRole
            );

            userRepository.saveAll(List.of(admin, teacher, student));
        }
    }
}