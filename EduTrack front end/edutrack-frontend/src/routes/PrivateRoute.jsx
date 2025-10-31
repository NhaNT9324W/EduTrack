import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext'; // Import hook useAuth

const PrivateRoute = () => {
    const { isAuthenticated, loading } = useAuth(); // Lấy trạng thái đăng nhập và loading

    // THÊM LOG: In ra trạng thái ban đầu
    console.log('PrivateRoute - Checking access:', { loading, isAuthenticated });

    // Nếu đang kiểm tra (loading), trả về null
    if (loading) {
        // THÊM LOG: Báo đang loading
        console.log('PrivateRoute - Still loading, returning null');
        return null;
    }

    // Nếu đã kiểm tra xong và *chưa* đăng nhập, chuyển về trang login
    if (!isAuthenticated) {
        // THÊM LOG: Báo đang chuyển hướng
        console.log('PrivateRoute - Not authenticated, redirecting to /login');
        return <Navigate to="/login" replace />;
    }

    // Nếu đã đăng nhập, cho phép hiển thị component con (Outlet)
    // THÊM LOG: Báo cho phép truy cập
    console.log('PrivateRoute - Authenticated, rendering Outlet');
    return <Outlet />;
};

export default PrivateRoute;