import api from './api'; // Import Axios instance đã cấu hình

// Hàm gọi API Đăng ký
export const register = async (userData) => {
    try {
        // userData là { username, password, fullName, email }
        const response = await api.post('/auth/register', userData);
        return response.data; // Trả về UserDTO
    } catch (error) {
        // Ném lỗi ra để component UI có thể bắt
        throw error.response?.data || new Error('Lỗi không xác định khi đăng ký');
    }
};

// Hàm gọi API Đăng nhập
export const login = async (credentials) => {
    try {
        // credentials là { username, password }
        const response = await api.post('/auth/login', credentials);

        // Trả về JwtResponse { token, username, role }
        return response.data;
    } catch (error) {
        throw error.response?.data || new Error('Lỗi không xác định khi đăng nhập');
    }
};

// (Hàm logout sẽ được thêm sau)