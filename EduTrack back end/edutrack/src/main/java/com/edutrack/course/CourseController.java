package com.edutrack.course;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/courses") // Base URL for all course-related APIs
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    // --- Public Endpoints (All Authenticated Roles) ---

    /**
     * GET /api/v1/courses
     * Lấy danh sách tất cả các khóa học.
     */
    @GetMapping
    public ResponseEntity<List<CourseDTO>> getAllCourses() {
        List<CourseDTO> courses = courseService.getAllCourses();
        return ResponseEntity.ok(courses);
    }

    /**
     * GET /api/v1/courses/{courseId}
     * Lấy thông tin chi tiết một khóa học.
     */
    @GetMapping("/{courseId}")
    public ResponseEntity<CourseDTO> getCourseById(@PathVariable Integer courseId) {
        // ResourceNotFoundException will be handled by the @ResponseStatus on the exception class
        CourseDTO course = courseService.getCourseById(courseId);
        return ResponseEntity.ok(course);
    }

    // --- Admin-Only Endpoints ---

    /**
     * POST /api/v1/courses
     * (Admin) Tạo một khóa học mới.
     */
    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')") // Chỉ Admin mới được tạo
    public ResponseEntity<?> createCourse(@Valid @RequestBody CourseCreateRequest request) {
        try {
            CourseDTO newCourse = courseService.createCourse(request);
            return new ResponseEntity<>(newCourse, HttpStatus.CREATED);
        } catch (Exception e) {
            // e.g., IllegalArgumentException if teacherId is not a TEACHER
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    /**
     * PUT /api/v1/courses/{courseId}
     * (Admin) Cập nhật một khóa học.
     */
    @PutMapping("/{courseId}")
    @PreAuthorize("hasAuthority('ADMIN')") // Chỉ Admin mới được sửa
    public ResponseEntity<?> updateCourse(@PathVariable Integer courseId, @Valid @RequestBody CourseUpdateRequest request) {
        try {
            CourseDTO updatedCourse = courseService.updateCourse(courseId, request);
            return ResponseEntity.ok(updatedCourse);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    /**
     * DELETE /api/v1/courses/{courseId}
     * (Admin) Xóa một khóa học.
     */
    @DeleteMapping("/{courseId}")
    @PreAuthorize("hasAuthority('ADMIN')") // Chỉ Admin mới được xóa
    public ResponseEntity<Void> deleteCourse(@PathVariable Integer courseId) {
        // ResourceNotFoundException will be handled
        courseService.deleteCourse(courseId);
        return ResponseEntity.noContent().build(); // Trả về 204 No Content
    }
}