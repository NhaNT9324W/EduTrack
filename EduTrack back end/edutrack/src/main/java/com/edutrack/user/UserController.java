package com.edutrack.user;

import com.edutrack.exception.ResourceNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
// Đặt URL base cho Admin
@RequestMapping("/api/v1/admin/users")
// Yêu cầu vai trò ADMIN cho tất cả API trong file này
@PreAuthorize("hasAuthority('ADMIN')")@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // GET /api/v1/admin/users
    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    // POST /api/v1/admin/users
    @PostMapping
    public ResponseEntity<?> createUser(@Valid @RequestBody AdminUserCreateRequest request) {
        try {
            UserDTO newUser = userService.createUserByAdmin(request);
            return new ResponseEntity<>(newUser, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // PUT /api/v1/admin/users/{userId}
    @PutMapping("/{userId}")
    public ResponseEntity<?> updateUser(@PathVariable Integer userId, @Valid @RequestBody AdminUserUpdateRequest request) {
        try {
            UserDTO updatedUser = userService.updateUserByAdmin(userId, request);
            return ResponseEntity.ok(updatedUser);
        } catch (ResourceNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // DELETE /api/v1/admin/users/{userId}
    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer userId) {
        try {
            userService.deleteUserByAdmin(userId);
            return ResponseEntity.noContent().build(); // Trả về 204 No Content
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }
}