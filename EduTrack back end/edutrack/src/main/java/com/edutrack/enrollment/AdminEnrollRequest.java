package com.edutrack.enrollment;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AdminEnrollRequest {

    @NotNull(message = "Student ID không được để trống")
    private Integer studentId;

    @NotNull(message = "Course ID không được để trống")
    private Integer courseId;
}