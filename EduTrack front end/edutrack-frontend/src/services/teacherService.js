import api from './api'; // Import Axios instance đã cấu hình

const API_URL = '/teacher';

/**
 * [Teacher] Lấy danh sách các khóa học mà giáo viên này phụ trách.
 * API: GET /api/v1/teacher/my-courses
 */
export const getMyCourses = async () => {
    try {
        const response = await api.get(`${API_URL}/my-courses`);
        return response.data; // Trả về mảng [CourseDTO]
    } catch (error) {
        console.error("Lỗi khi lấy danh sách khóa học của giáo viên:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải danh sách khóa học.");
    }
};

/**
 * [Teacher] Lấy danh sách học viên trong một khóa học cụ thể.
 * API: GET /api/v1/teacher/courses/{courseId}/students
 */
export const getEnrollmentsForCourse = async (courseId) => {
    try {
        const response = await api.get(`${API_URL}/courses/${courseId}/students`);
        return response.data; // Trả về mảng [EnrollmentDTO]
    } catch (error) {
        console.error("Lỗi khi lấy danh sách học viên:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải danh sách học viên.");
    }
};

/**
 * [Teacher] Cập nhật điểm cho học viên.
 * API: PUT /api/v1/teacher/grades
 * gradeData: { enrollmentId, grade }
 */
export const updateGrade = async (gradeData) => {
    try {
        const response = await api.put(`${API_URL}/grades`, gradeData);
        return response.data; // Trả về EnrollmentDTO đã cập nhật
    } catch (error) {
        console.error("Lỗi khi cập nhật điểm:", error.response?.data);
        throw error.response?.data || new Error("Cập nhật điểm thất bại.");
    }
};

/**
 * (MỚI) [Teacher] Cập nhật thông tin khóa học của mình (US-T02)
 * API: PUT /api/v1/teacher/my-courses/{courseId}
 * courseData: { courseName, description }
 */
export const updateMyCourse = async (courseId, courseData) => {
    try {
        const response = await api.put(`${API_URL}/my-courses/${courseId}`, courseData);
        return response.data; // Trả về CourseDTO đã cập nhật
    } catch (error) {
        console.error("Lỗi khi cập nhật khóa học:", error.response?.data);
        throw error.response?.data || new Error("Cập nhật khóa học thất bại.");
    }
};