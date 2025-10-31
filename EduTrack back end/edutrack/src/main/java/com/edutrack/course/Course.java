package com.edutrack.course;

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
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "course_name", nullable = false, length = 255)
    private String courseName;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    // Mối quan hệ N-1: Nhiều khóa học có thể được dạy bởi 1 giáo viên
    @ManyToOne(fetch = FetchType.LAZY) // Dùng LAZY để tối ưu hiệu năng
    @JoinColumn(name = "teacher_id", referencedColumnName = "id")
    private User teacher; // Liên kết đến Entity User
}