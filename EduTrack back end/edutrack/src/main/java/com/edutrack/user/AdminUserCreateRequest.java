package com.edutrack.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
public class AdminUserCreateRequest {

    @NotEmpty(message = "Username không được để trống")
    private String username;

    @NotEmpty(message = "Mật khẩu không được để trống")
    private String password;

    @NotEmpty(message = "Họ tên không được để trống")
    private String fullName;

    @NotEmpty(message = "Email không được để trống")
    @Email(message = "Email không đúng định dạng")
    private String email;

    @NotEmpty(message = "Vai trò không được để trống (ADMIN, TEACHER, STUDENT)")
    private String role; // "ADMIN", "TEACHER", hoặc "STUDENT"
}