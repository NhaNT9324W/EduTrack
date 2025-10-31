package com.edutrack.course;

import com.edutrack.exception.ResourceNotFoundException;
import com.edutrack.user.User;
import com.edutrack.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository; // To find the teacher

    /**
     * Helper to convert Course Entity to CourseDTO
     */
    private CourseDTO toCourseDTO(Course course) {
        return new CourseDTO(
                course.getId(),
                course.getCourseName(),
                course.getDescription(),
                course.getTeacher() != null ? course.getTeacher().getId() : null,
                course.getTeacher() != null ? course.getTeacher().getFullName() : null
        );
    }

    /**
     * Helper to find a User (Teacher) by ID
     */
    private User findTeacherById(Integer teacherId) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giáo viên với ID: " + teacherId));

        // Optional: Check if this user actually has the TEACHER role
        if (!"TEACHER".equals(teacher.getRole().getName())) {
            throw new IllegalArgumentException("Người dùng (ID: " + teacherId + ") không phải là giáo viên (TEACHER).");
        }
        return teacher;
    }

    // --- CRUD Logic ---

    /**
     * [Admin] Create a new course
     */
    public CourseDTO createCourse(CourseCreateRequest request) {
        User teacher = findTeacherById(request.getTeacherId());

        Course course = new Course();
        course.setCourseName(request.getCourseName());
        course.setDescription(request.getDescription());
        course.setTeacher(teacher);

        Course savedCourse = courseRepository.save(course);
        return toCourseDTO(savedCourse);
    }

    /**
     * [Admin] Update an existing course
     */
    public CourseDTO updateCourse(Integer courseId, CourseUpdateRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + courseId));

        User teacher = findTeacherById(request.getTeacherId());

        course.setCourseName(request.getCourseName());
        course.setDescription(request.getDescription());
        course.setTeacher(teacher);

        Course updatedCourse = courseRepository.save(course);
        return toCourseDTO(updatedCourse);
    }

    /**
     * [Admin] Delete a course
     */
    public void deleteCourse(Integer courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + courseId));

        // TODO: Add logic to check for existing enrollments before deleting
        // if (enrollmentRepository.existsByCourseId(courseId)) {
        //    throw new IllegalStateException("Không thể xóa khóa học đã có học viên đăng ký.");
        // }

        courseRepository.delete(course);
    }

    /**
     * [All Roles] Get all courses
     */
    @Transactional(readOnly = true)
    public List<CourseDTO> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(this::toCourseDTO)
                .collect(Collectors.toList());
    }

    /**
     * [All Roles] Get a single course by ID
     */
    @Transactional(readOnly = true)
    public CourseDTO getCourseById(Integer courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + courseId));
        return toCourseDTO(course);
    }

    // 2. THÊM PHƯƠNG THỨC MỚI NÀY VÀO CUỐI FILE:
    /**
     * [Teacher] Lấy các khóa học của giáo viên đang đăng nhập
     */
    @Transactional(readOnly = true)
    public List<CourseDTO> getCoursesByTeacher() {
        // 1. Lấy username của giáo viên đang đăng nhập từ Spring Security
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        // 2. Tìm User (Teacher) trong DB
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giáo viên: " + username));

        // 3. (Kiểm tra lại) Đảm bảo user này đúng là TEACHER
        if (!"TEACHER".equals(teacher.getRole().getName())) {
            throw new AccessDeniedException("Người dùng không có vai trò TEACHER");
        }

        // 4. Lấy các khóa học bằng hàm mới trong Repository
        List<Course> courses = courseRepository.findAllByTeacherId(teacher.getId());

        // 5. Chuyển đổi sang DTO
        return courses.stream()
                .map(this::toCourseDTO) // Dùng lại hàm helper
                .collect(Collectors.toList());
    }

    /**
     * [Teacher] Cập nhật khóa học của chính mình (US-T02)
     */
    public CourseDTO updateCourseByTeacher(Integer courseId, TeacherCourseUpdateRequest request) {
        // 1. Lấy thông tin Teacher đang đăng nhập
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giáo viên: " + username));

        // 2. Tìm khóa học
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khóa học với ID: " + courseId));

        // 3. KIỂM TRA BẢO MẬT: Đảm bảo giáo viên này sở hữu khóa học
        if (course.getTeacher() == null || !course.getTeacher().getId().equals(teacher.getId())) {
            throw new AccessDeniedException("Bạn không có quyền chỉnh sửa khóa học này.");
        }

        // 4. Cập nhật thông tin
        course.setCourseName(request.getCourseName());
        course.setDescription(request.getDescription());

        Course updatedCourse = courseRepository.save(course);
        return toCourseDTO(updatedCourse);
    }
}