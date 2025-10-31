import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import các trang chung
import HomePage from '../pages/HomePage';
import AuthPage from '../pages/AuthPage';
import NotFoundPage from '../pages/NotFoundPage';

// Import Layout chính
import MainLayout from '../components/layout/MainLayout';

// Import các component bảo vệ route
import PrivateRoute from './PrivateRoute';
import RoleBasedRoute from './RoleBasedRoute';

// Import các trang Feature
import UserManagement from '../pages/admin/UserManagement';
import CourseManagement from '../pages/admin/CourseManagement';
// 1. Import AdminDashboard
import AdminDashboard from '../pages/admin/AdminDashboard';
import MyRegisteredCourses from '../pages/student/MyRegisteredCourses';
import StudentDashboard from '../pages/student/StudentDashboard';
import MyCourses from '../pages/teacher/MyCourses';
import GradeEntry from '../pages/teacher/GradeEntry';
import TeacherDashboard from '../pages/teacher/TeacherDashboard';

function AppRoutes() {
    return (
        <Routes>
            {/* Các route công khai (không có layout) */}
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="*" element={<NotFoundPage />} />

            {/* CÁC ROUTE ĐƯỢC BẢO VỆ (Dùng MainLayout) */}
            <Route element={<PrivateRoute />}>
                <Route element={<MainLayout />}>

                    <Route path="/" element={<HomePage />} />

                    {/* --- Routes cho ADMIN --- */}
                    <Route element={<RoleBasedRoute allowedRoles={['ADMIN']} />}>
                        {/* 2. Sửa route /admin */}
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/users" element={<UserManagement />} />
                        <Route path="/admin/courses" element={<CourseManagement />} />
                    </Route>

                    {/* --- Routes cho TEACHER --- */}
                    <Route element={<RoleBasedRoute allowedRoles={['TEACHER']} />}>
                        <Route path="/teacher" element={<TeacherDashboard />} />
                        <Route path="/teacher/my-courses" element={<MyCourses />} />
                        <Route path="/teacher/courses/:courseId/grades" element={<GradeEntry />} />
                    </Route>

                    {/* --- Routes cho STUDENT --- */}
                    <Route element={<RoleBasedRoute allowedRoles={['STUDENT']} />}>
                        <Route path="/student" element={<StudentDashboard />} />
                        <Route path="/student/my-courses" element={<MyRegisteredCourses />} />
                        <Route path="/student/my-grades" element={<MyRegisteredCourses />} />
                    </Route>

                </Route> {/* Đóng MainLayout */}
            </Route> {/* Đóng PrivateRoute */}

        </Routes>
    );
}

export default AppRoutes;