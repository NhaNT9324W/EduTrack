package com.edutrack.user;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor // <-- Dòng này sẽ tự động tạo constructor 5 tham số
public class UserDTO {

    // Đây là DTO an toàn, không chứa mật khẩu

    private Integer id;
    private String username;
    private String fullName;
    private String email;
    private String role; // Chỉ trả về tên của Role
}