package com.edutrack.course;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

// DTO này chỉ chứa các trường mà Teacher được phép sửa
@Data
public class TeacherCourseUpdateRequest {

    @NotEmpty(message = "Tên khóa học không được để trống")
    private String courseName;

    private String description;

    // Không chứa teacherId, vì giáo viên không thể tự đổi người dạy
}