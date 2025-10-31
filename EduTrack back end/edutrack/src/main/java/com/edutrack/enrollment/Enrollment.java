package com.edutrack.enrollment;

import com.edutrack.course.Course;
import com.edutrack.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "enrollments",
        // Thêm một ràng buộc (constraint) để đảm bảo một học viên
        // không thể đăng ký 2 lần vào cùng 1 khóa học
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"student_id", "course_id"})
        }
)
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // Mối quan hệ N-1 với User (Student)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", referencedColumnName = "id", nullable = false)
    private User student;

    // Mối quanệ N-1 với Course
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", referencedColumnName = "id", nullable = false)
    private Course course;

    @Column(name = "grade")
    private Double grade; // Điểm số (có thể là null)

    @Column(name = "progress")
    private Integer progress; // Tiến độ (ví dụ: 0-100%)
}