package com.edutrack.enrollment;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EnrollmentDTO {

    private Integer enrollmentId;

    private Integer courseId;
    private String courseName;

    private Integer studentId;
    private String studentName; // Student's full name

    private String teacherName; // Teacher's full name

    private Double grade;
    private Integer progress;
}