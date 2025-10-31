import api from './api'; // Import Axios instance đã cấu hình

const API_URL = '/courses';

/**
 * [Public] Lấy tất cả khóa học
 * API: GET /api/v1/courses
 */
export const getAllCourses = async () => {
    try {
        const response = await api.get(API_URL);
        return response.data; // Trả về mảng [CourseDTO]
    } catch (error) {
        console.error("Lỗi khi lấy danh sách khóa học:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải danh sách khóa học.");
    }
};

/**
 * [Public] Lấy chi tiết một khóa học
 * API: GET /api/v1/courses/{courseId}
 */
export const getCourseById = async (courseId) => {
    try {
        const response = await api.get(`${API_URL}/${courseId}`);
        return response.data; // Trả về CourseDTO
    } catch (error) {
        console.error("Lỗi khi lấy chi tiết khóa học:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải chi tiết khóa học.");
    }
};

/**
 * [Admin] Tạo khóa học mới
 * API: POST /api/v1/courses
 * courseData: { courseName, description, teacherId }
 */
export const createCourse = async (courseData) => {
    try {
        const response = await api.post(API_URL, courseData);
        return response.data; // Trả về CourseDTO mới
    } catch (error) {
        console.error("Lỗi khi tạo khóa học:", error.response?.data);
        throw error.response?.data || new Error("Tạo khóa học thất bại.");
    }
};

/**
 * [Admin] Cập nhật khóa học
 * API: PUT /api/v1/courses/{courseId}
 * courseData: { courseName, description, teacherId }
 */
export const updateCourse = async (courseId, courseData) => {
    try {
        const response = await api.put(`${API_URL}/${courseId}`, courseData);
        return response.data; // Trả về CourseDTO đã cập nhật
    } catch (error) {
        console.error("Lỗi khi cập nhật khóa học:", error.response?.data);
        throw error.response?.data || new Error("Cập nhật khóa học thất bại.");
    }
};

/**
 * [Admin] Xóa khóa học
 * API: DELETE /api/v1/courses/{courseId}
 */
export const deleteCourse = async (courseId) => {
    try {
        await api.delete(`${API_URL}/${courseId}`);
    } catch (error) {
        console.error("Lỗi khi xóa khóa học:", error.response?.data);
        throw error.response?.data || new Error("Xóa khóa học thất bại.");
    }
};