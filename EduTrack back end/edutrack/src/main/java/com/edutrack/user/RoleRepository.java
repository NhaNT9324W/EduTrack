package com.edutrack.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Integer> {
    // Spring Data JPA sẽ tự tạo hàm này dựa theo tên
    // Dùng để tìm Role "STUDENT" khi đăng ký [cite: 521]
    Optional<Role> findByName(String name);
}