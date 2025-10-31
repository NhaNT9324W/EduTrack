package com.edutrack.enrollment;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1") // Đặt base URL chung
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    // --- ADMIN Endpoints ---

    /**
     * [ADMIN] Ghi danh một học viên vào khóa học.
     * API: POST /api/v1/admin/enroll
     */
    @PostMapping("/admin/enroll")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<?> enrollStudent(@Valid @RequestBody AdminEnrollRequest request) {
        try {
            EnrollmentDTO newEnrollment = enrollmentService.enrollStudentByAdmin(request);
            return new ResponseEntity<>(newEnrollment, HttpStatus.CREATED);
        } catch (Exception e) {
            // (Ví dụ: IllegalStateException nếu đã tồn tại, ResourceNotFoundException)
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // --- TEACHER Endpoints ---

    /**
     * [TEACHER] Lấy danh sách học viên trong một khóa học cụ thể của giáo viên.
     * API: GET /api/v1/teacher/courses/{courseId}/students
     */
    @GetMapping("/teacher/courses/{courseId}/students")
    @PreAuthorize("hasAuthority('TEACHER')")
    public ResponseEntity<?> getStudentsForCourse(@PathVariable Integer courseId) {
        try {
            List<EnrollmentDTO> enrollments = enrollmentService.getEnrollmentsForCourse(courseId);
            return ResponseEntity.ok(enrollments);
        } catch (SecurityException e) {
            // Nếu giáo viên không dạy khóa này
            return new ResponseEntity<>(e.getMessage(), HttpStatus.FORBIDDEN);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    /**
     * [TEACHER] Cập nhật điểm cho học viên.
     * API: PUT /api/v1/teacher/grades
     */
    @PutMapping("/teacher/grades")
    @PreAuthorize("hasAuthority('TEACHER')")
    public ResponseEntity<?> updateGrade(@Valid @RequestBody GradeUpdateRequest request) {
        try {
            EnrollmentDTO updatedEnrollment = enrollmentService.updateGrade(request);
            return ResponseEntity.ok(updatedEnrollment);
        } catch (SecurityException e) {
            // Nếu giáo viên không dạy khóa này
            return new ResponseEntity<>(e.getMessage(), HttpStatus.FORBIDDEN);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // --- STUDENT Endpoints ---

    /**
     * [STUDENT] Lấy tất cả các khóa học đã đăng ký và điểm số của mình.
     * API: GET /api/v1/student/my-enrollments
     */
    @GetMapping("/student/my-enrollments")
    @PreAuthorize("hasAuthority('STUDENT')")
    public ResponseEntity<List<EnrollmentDTO>> getMyEnrollments() {
        // Service sẽ tự động lấy ID của student đã đăng nhập
        List<EnrollmentDTO> myEnrollments = enrollmentService.getMyEnrollments();
        return ResponseEntity.ok(myEnrollments);
    }

    /**
     * [ADMIN] Ghi danh HÀNG LOẠT học viên.
     * API: POST /api/v1/admin/enroll-batch
     */
    @PostMapping("/admin/enroll-batch")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<?> enrollStudentsBatch(@Valid @RequestBody AdminBatchEnrollRequest request) {
        try {
            List<EnrollmentDTO> newEnrollments = enrollmentService.enrollStudentsBatchByAdmin(request);
            // Trả về số lượng học viên đã được ghi danh thành công
            return new ResponseEntity<>(newEnrollments, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}