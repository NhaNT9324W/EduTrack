package com.edutrack.course;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourseDTO {
    private Integer id;
    private String courseName;
    private String description;

    // We'll include teacher's ID and Name
    private Integer teacherId;
    private String teacherName;
}