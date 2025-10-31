package com.edutrack.enrollment;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class GradeUpdateRequest {

    @NotNull(message = "Enrollment ID không được để trống")
    private Integer enrollmentId; // The ID of the specific student-course link

    @NotNull(message = "Điểm không được để trống")
    @Min(value = 0, message = "Điểm không thể nhỏ hơn 0")
    @Max(value = 10, message = "Điểm không thể lớn hơn 10") // Assuming a 0-10 scale
    private Double grade;
}