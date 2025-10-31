package com.edutrack.course;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List; // <-- 1. Thêm import này

@Repository
public interface CourseRepository extends JpaRepository<Course, Integer> {

    // 2. THÊM HÀM NÀY:
    // Spring Data JPA sẽ tự hiểu và tạo câu lệnh SQL
    // SELECT * FROM courses WHERE teacher_id = ?
    List<Course> findAllByTeacherId(Integer teacherId);
}