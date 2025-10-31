package com.edutrack.teacher;

import com.edutrack.course.CourseDTO;
import com.edutrack.course.CourseService;
import com.edutrack.course.TeacherCourseUpdateRequest; // 1. Import DTO mới
import com.edutrack.exception.ResourceNotFoundException; // 2. Import Exception
import jakarta.validation.Valid; // 3. Import @Valid
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus; // 4. Import HttpStatus
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException; // 5. Import Exception
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*; // 6. Import (PUT, Path, Body)

import java.util.List;

@RestController
@RequestMapping("/api/v1/teacher")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('TEACHER')")
public class TeacherController {

    private final CourseService courseService;

    /**
     * [TEACHER] Lấy danh sách các khóa học mà giáo viên này phụ trách.
     * API: GET /api/v1/teacher/my-courses
     */
    @GetMapping("/my-courses")
    public ResponseEntity<List<CourseDTO>> getMyAssignedCourses() {
        List<CourseDTO> courses = courseService.getCoursesByTeacher();
        return ResponseEntity.ok(courses);
    }

    /**
     * [TEACHER] Cập nhật khóa học của mình (US-T02)
     * API: PUT /api/v1/teacher/my-courses/{courseId}
     */
    @PutMapping("/my-courses/{courseId}")
    public ResponseEntity<?> updateMyCourse(
            @PathVariable Integer courseId,
            @Valid @RequestBody TeacherCourseUpdateRequest request) {
        try {
            CourseDTO updatedCourse = courseService.updateCourseByTeacher(courseId, request);
            return ResponseEntity.ok(updatedCourse);
        } catch (ResourceNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (AccessDeniedException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.FORBIDDEN);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}