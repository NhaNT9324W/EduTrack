import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Component nhận vào một prop là `allowedRoles` (mảng các vai trò được phép)
const RoleBasedRoute = ({ allowedRoles }) => {
    const { user, isAuthenticated, loading } = useAuth(); // Lấy thông tin user

    if (loading) {
        return <div>Đang tải...</div>;
    }

    // Kiểm tra đăng nhập trước (giống PrivateRoute)
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Kiểm tra vai trò
    // Nếu vai trò của user không nằm trong danh sách allowedRoles, chuyển về trang chủ
    if (!allowedRoles || !allowedRoles.includes(user?.role)) {
        console.warn(`Truy cập bị từ chối: User role (${user?.role}) không nằm trong allowedRoles (${allowedRoles})`);
        return <Navigate to="/" replace />; // Hoặc trang "Không có quyền truy cập"
    }

    // Nếu đăng nhập và đúng vai trò, cho phép hiển thị
    return <Outlet />;
};

export default RoleBasedRoute;