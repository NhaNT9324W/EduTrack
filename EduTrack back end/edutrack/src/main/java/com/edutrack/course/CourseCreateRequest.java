package com.edutrack.course;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CourseCreateRequest {

    @NotEmpty(message = "Tên khóa học không được để trống")
    private String courseName;

    private String description;

    @NotNull(message = "ID giáo viên không được để trống")
    private Integer teacherId; // Admin must assign a teacher (by ID)
}