import api from './api'; // Import Axios instance đã cấu hình

const API_URL = '/student';

/**
 * [Student] Lấy tất cả các khóa học đã đăng ký và điểm số của mình.
 * API: GET /api/v1/student/my-enrollments
 */
export const getMyEnrollments = async () => {
    try {
        const response = await api.get(`${API_URL}/my-enrollments`);
        return response.data; // Trả về mảng [EnrollmentDTO]
    } catch (error) {
        console.error("Lỗi khi lấy danh sách khóa học đã đăng ký:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải danh sách khóa học.");
    }
};