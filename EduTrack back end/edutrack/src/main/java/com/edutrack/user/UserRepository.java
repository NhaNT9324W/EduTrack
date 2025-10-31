package com.edutrack.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    // Dùng cho chức năng Đăng nhập (Luồng 1) [cite: 588, 568]
    Optional<User> findByUsername(String username);

    // Dùng để kiểm tra trùng lặp khi Đăng ký (Luồng 3) [cite: 612]
    Boolean existsByUsername(String username);
    Boolean existsByEmail(String email);
}