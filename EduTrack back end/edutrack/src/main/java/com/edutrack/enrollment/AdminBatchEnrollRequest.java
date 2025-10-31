package com.edutrack.enrollment;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class AdminBatchEnrollRequest {

    @NotNull(message = "Course ID không được để trống")
    private Integer courseId;

    @NotEmpty(message = "Danh sách Student ID không được để trống")
    private List<Integer> studentIds;
}