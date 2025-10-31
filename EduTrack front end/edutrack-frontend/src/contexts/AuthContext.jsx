import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin } from '../services/authService'; // Import hàm login từ service
import api from '../services/api'; // Import axios instance để cấu hình interceptor

// 1. Tạo Context
const AuthContext = createContext(null);

// 2. Tạo Provider Component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Lưu { username, role, token }
    const [loading, setLoading] = useState(true); // Trạng thái kiểm tra ban đầu

    // 3. Kiểm tra localStorage khi component mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                // Cấu hình axios gửi token mặc định nếu user tồn tại
                api.defaults.headers.common['Authorization'] = `Bearer ${parsedUser.token}`;
            } catch (error) {
                console.error("Lỗi parse user từ localStorage:", error);
                localStorage.removeItem('user'); // Xóa nếu dữ liệu bị hỏng
            }
        }
        setLoading(false); // Kết thúc kiểm tra
    }, []);

    // 4. Hàm Login
    const login = async (credentials) => {
        try {
            const data = await apiLogin(credentials); // Gọi API login
            const userData = {
                username: data.username,
                role: data.role,
                token: data.token
            };
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData)); // Lưu vào localStorage
            // Cấu hình axios gửi token mặc định
            api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
            return userData; // Trả về thông tin user
        } catch (error) {
            console.error("Lỗi đăng nhập:", error);
            // Ném lỗi ra để LoginPage xử lý
            throw error;
        }
    };

    // 5. Hàm Logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        // Xóa token khỏi header mặc định của axios
        delete api.defaults.headers.common['Authorization'];
    };

    // 6. Cung cấp giá trị cho Context
    const value = {
        user,       // Thông tin user hiện tại (hoặc null)
        isAuthenticated: !!user, // true nếu đã đăng nhập, false nếu chưa
        loading,    // true nếu đang kiểm tra localStorage ban đầu
        login,      // Hàm để đăng nhập
        logout      // Hàm để đăng xuất
    };

    return (
        <AuthContext.Provider value={value}>
            {/* Chỉ render children khi đã kiểm tra xong localStorage */}
            {!loading && children}
        </AuthContext.Provider>
    );
};

// 7. Tạo custom Hook để dễ dàng sử dụng Context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};