import api from './api'; // Import Axios instance đã cấu hình

// Base URL cho các API user (để dễ quản lý)
const API_URL = '/admin/users';

/**
 * [Admin] Lấy tất cả người dùng
 */
export const getAllUsers = async () => {
    try {
        const response = await api.get(API_URL);
        return response.data; // Trả về mảng [UserDTO]
    } catch (error) {
        console.error("Lỗi khi lấy danh sách người dùng:", error.response?.data);
        throw error.response?.data || new Error("Không thể tải danh sách người dùng.");
    }
};

/**
 * [Admin] Tạo người dùng mới
 */
export const createUser = async (userData) => {
    try {
        const response = await api.post(API_URL, userData);
        return response.data; // Trả về UserDTO của user mới
    } catch (error) {
        console.error("Lỗi khi tạo người dùng:", error.response?.data);
        throw error.response?.data || new Error("Tạo người dùng thất bại.");
    }
};

/**
 * [Admin] Cập nhật người dùng
 */
export const updateUser = async (userId, userData) => {
    try {
        const response = await api.put(`${API_URL}/${userId}`, userData);
        return response.data; // Trả về UserDTO đã cập nhật
    } catch (error) {
        console.error("Lỗi khi cập nhật người dùng:", error.response?.data);
        throw error.response?.data || new Error("Cập nhật người dùng thất bại.");
    }
};

/**
 * [Admin] Xóa người dùng
 */
export const deleteUser = async (userId) => {
    try {
        await api.delete(`${API_URL}/${userId}`);
    } catch (error) {
        console.error("Lỗi khi xóa người dùng:", error.response?.data);
        throw error.response?.data || new Error("Xóa người dùng thất bại.");
    }
};

/**
 * [Admin] Ghi danh một học viên (Cũ - giữ lại để tham khảo)
 */
export const enrollStudent = async (data) => {
    try {
        const response = await api.post('/admin/enroll', data);
        return response.data; // Trả về EnrollmentDTO
    } catch (error) {
        console.error("Lỗi khi ghi danh học viên:", error.response?.data);
        throw error.response?.data || new Error("Ghi danh thất bại.");
    }
};

/**
 * [Admin] Ghi danh HÀNG LOẠT học viên
 * API: POST /api/v1/admin/enroll-batch
 * data: { courseId, studentIds: [...] }
 */
export const enrollStudentsBatch = async (data) => {
    try {
        const response = await api.post('/admin/enroll-batch', data);
        return response.data; // Trả về danh sách [EnrollmentDTO]
    } catch (error) {
        console.error("Lỗi khi ghi danh hàng loạt:", error.response?.data);
        throw error.response?.data || new Error("Ghi danh hàng loạt thất bại.");
    }
};