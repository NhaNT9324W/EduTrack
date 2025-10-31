package com.edutrack.user;

import com.edutrack.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.edutrack.auth.RegisterRequest; // Giữ lại RegisterRequest cho auth
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional // Đảm bảo các thao tác DB được quản lý
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    // --- Logic cho Authentication (Giữ nguyên) ---

    public User registerStudent(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Lỗi: Username đã tồn tại!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Lỗi: Email đã tồn tại!");
        }
        Role studentRole = roleRepository.findByName("STUDENT")
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy vai trò STUDENT."));

        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setFullName(request.getFullName());
        newUser.setEmail(request.getEmail());
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));
        newUser.setRole(studentRole);
        return userRepository.save(newUser);
    }

    // --- Logic mới cho Admin CRUD ---

    /**
     * Helper private để map User (Entity) sang UserDTO (an toàn)
     */
    private UserDTO toUserDTO(User user) {
        return new UserDTO(
                user.getId(),
                user.getUsername(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().getName()
        );
    }

    /**
     * Helper private để tìm Role bằng tên
     */
    private Role getRoleOrThrow(String roleName) {
        return roleRepository.findByName(roleName.toUpperCase())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy vai trò: " + roleName));
    }

    /**
     * (Admin) Lấy tất cả người dùng
     */
    @Transactional(readOnly = true)
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toUserDTO) // Dùng hàm helper
                .collect(Collectors.toList());
    }

    /**
     * (Admin) Tạo người dùng mới
     */
    public UserDTO createUserByAdmin(AdminUserCreateRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Lỗi: Username đã tồn tại!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Lỗi: Email đã tồn tại!");
        }

        Role userRole = getRoleOrThrow(request.getRole());

        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setFullName(request.getFullName());
        newUser.setEmail(request.getEmail());
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));
        newUser.setRole(userRole);

        User savedUser = userRepository.save(newUser);
        return toUserDTO(savedUser);
    }

    /**
     * (Admin) Cập nhật người dùng
     */
    public UserDTO updateUserByAdmin(Integer userId, AdminUserUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy user với ID: " + userId));

        // Kiểm tra email trùng (nếu email thay đổi)
        if (!user.getEmail().equals(request.getEmail()) && userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Lỗi: Email đã tồn tại!");
        }

        Role userRole = getRoleOrThrow(request.getRole());

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setRole(userRole);

        User updatedUser = userRepository.save(user);
        return toUserDTO(updatedUser);
    }

    /**
     * (Admin) Xóa người dùng
     */
    public void deleteUserByAdmin(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy user với ID: " + userId));

        // (Sau này cần thêm logic kiểm tra xem user có liên quan đến khóa học/điểm số không)

        userRepository.delete(user);
    }
}