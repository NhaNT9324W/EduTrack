package com.edutrack.enrollment;

import com.edutrack.exception.ResourceNotFoundException;
import com.edutrack.course.Course;
import com.edutrack.course.CourseRepository;
import com.edutrack.user.User;
import com.edutrack.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    /**
     * Helper to convert Enrollment Entity to EnrollmentDTO
     */
    private EnrollmentDTO toEnrollmentDTO(Enrollment enrollment) {
        return new EnrollmentDTO(
                enrollment.getId(),
                enrollment.getCourse().getId(),
                enrollment.getCourse().getCourseName(),
                enrollment.getStudent().getId(),
                enrollment.getStudent().getFullName(),
                enrollment.getCourse().getTeacher() != null ? enrollment.getCourse().getTeacher().getFullName() : "N/A",
                enrollment.getGrade(),
                enrollment.getProgress()
        );
    }

    /**
     * [Admin] Enrolls a student in a course
     */
    public EnrollmentDTO enrollStudentByAdmin(AdminEnrollRequest request) {
        // Check if already enrolled
        if (enrollmentRepository.existsByStudentIdAndCourseId(request.getStudentId(), request.getCourseId())) {
            throw new IllegalStateException("Học viên này đã được ghi danh vào khóa học.");
        }

        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy học viên với ID: " + request.getStudentId()));

        // Validate role
        if (!"STUDENT".equals(student.getRole().getName())) {
            throw new IllegalArgumentException("User (ID: " + student.getId() + ") không phải là học viên (STUDENT).");
        }

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + request.getCourseId()));

        Enrollment newEnrollment = new Enrollment();
        newEnrollment.setStudent(student);
        newEnrollment.setCourse(course);
        newEnrollment.setGrade(null); // Grade starts as null
        newEnrollment.setProgress(0); // Progress starts at 0

        Enrollment savedEnrollment = enrollmentRepository.save(newEnrollment);
        return toEnrollmentDTO(savedEnrollment);
    }

    /**
     * [Student] Gets their own enrollments/grades
     */
    @Transactional(readOnly = true)
    public List<EnrollmentDTO> getMyEnrollments() {
        // Get username from security context
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy người dùng: " + username));

        List<Enrollment> enrollments = enrollmentRepository.findAllByStudentId(student.getId());

        return enrollments.stream()
                .map(this::toEnrollmentDTO)
                .collect(Collectors.toList());
    }

    /**
     * [Teacher] Gets enrollments for one of their courses
     */
    @Transactional(readOnly = true)
    public List<EnrollmentDTO> getEnrollmentsForCourse(Integer courseId) {
        // Get username from security context
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy người dùng: " + username));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + courseId));

        // Security Check: Ensure the teacher requesting this list is the one teaching the course
        if (!course.getTeacher().getId().equals(teacher.getId())) {
            throw new SecurityException("Bạn không có quyền xem danh sách lớp của khóa học này.");
        }

        List<Enrollment> enrollments = enrollmentRepository.findAllByCourseId(courseId);

        return enrollments.stream()
                .map(this::toEnrollmentDTO)
                .collect(Collectors.toList());
    }

    /**
     * [Teacher] Updates a grade for a student
     */
    public EnrollmentDTO updateGrade(GradeUpdateRequest request) {
        // Get username from security context
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy người dùng: " + username));

        Enrollment enrollment = enrollmentRepository.findById(request.getEnrollmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy lượt ghi danh với ID: " + request.getEnrollmentId()));

        // Security Check: Ensure the teacher updating the grade is the one teaching the course
        if (!enrollment.getCourse().getTeacher().getId().equals(teacher.getId())) {
            throw new SecurityException("Bạn không có quyền cập nhật điểm cho khóa học này.");
        }

        enrollment.setGrade(request.getGrade());

        // Optionally, set progress to 100 when a grade is given
        enrollment.setProgress(100);

        Enrollment updatedEnrollment = enrollmentRepository.save(enrollment);
        return toEnrollmentDTO(updatedEnrollment);
    }

    /**
     * [Admin] Ghi danh HÀNG LOẠT học viên vào một khóa học
     */
    public List<EnrollmentDTO> enrollStudentsBatchByAdmin(AdminBatchEnrollRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + request.getCourseId()));

        List<User> students = userRepository.findAllById(request.getStudentIds());

        // Kiểm tra xem tất cả ID đều hợp lệ
        if (students.size() != request.getStudentIds().size()) {
            throw new ResourceNotFoundException("Một vài Student ID không tìm thấy.");
        }

        List<Enrollment> newEnrollments = new ArrayList<>();

        for (User student : students) {
            // 1. Kiểm tra vai trò
            if (!"STUDENT".equals(student.getRole().getName())) {
                // Bỏ qua nếu user không phải là STUDENT
                System.err.println("Bỏ qua User ID: " + student.getId() + " vì không phải là STUDENT.");
                continue;
            }

            // 2. Kiểm tra xem đã được ghi danh chưa
            if (enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), course.getId())) {
                // Bỏ qua nếu đã ghi danh
                System.err.println("Bỏ qua User ID: " + student.getId() + " vì đã được ghi danh.");
                continue;
            }

            // 3. Tạo bản ghi ghi danh mới
            Enrollment newEnrollment = new Enrollment();
            newEnrollment.setStudent(student);
            newEnrollment.setCourse(course);
            newEnrollment.setGrade(null);
            newEnrollment.setProgress(0);
            newEnrollments.add(newEnrollment);
        }

        // 4. Lưu tất cả bản ghi mới vào DB
        List<Enrollment> savedEnrollments = enrollmentRepository.saveAll(newEnrollments);

        return savedEnrollments.stream()
                .map(this::toEnrollmentDTO)
                .collect(Collectors.toList());
    }
}