package com.edutrack.enrollment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Integer> {

    // Tự động tạo hàm tìm các lượt ghi danh theo ID của học viên
    List<Enrollment> findAllByStudentId(Integer studentId);

    // Tự động tạo hàm tìm các lượt ghi danh theo ID của khóa học
    List<Enrollment> findAllByCourseId(Integer courseId);

    // Tự động tạo hàm kiểm tra xem một học viên đã đăng ký khóa học này chưa
    boolean existsByStudentIdAndCourseId(Integer studentId, Integer courseId);

    // Tìm một bản ghi ghi danh cụ thể
    Optional<Enrollment> findByStudentIdAndCourseId(Integer studentId, Integer courseId);
}