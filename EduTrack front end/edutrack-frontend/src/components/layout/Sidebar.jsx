import React from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom'; // Dùng NavLink để biết link nào đang active
import { useAuth } from '../../contexts/AuthContext';

// Kích thước chiều rộng của Sidebar
const drawerWidth = 240;

// Danh sách các link cho mỗi vai trò
const adminLinks = [
    { text: 'Dashboard', to: '/admin' },
    { text: 'Quản lý User', to: '/admin/users' },
    { text: 'Quản lý Khóa học', to: '/admin/courses' },
    // Thêm các link Admin khác ở đây
];

const teacherLinks = [
    { text: 'Dashboard', to: '/teacher' },
    { text: 'Khóa học của tôi', to: '/teacher/my-courses' },
    // { text: 'Nhập điểm', to: '/teacher/grade-entry' },
];

const studentLinks = [
    { text: 'Dashboard', to: '/student' },
    { text: 'Khóa học đã đăng ký', to: '/student/my-courses' },
    { text: 'Xem điểm', to: '/student/my-grades' },
];

const Sidebar = () => {
    const { user } = useAuth(); // Lấy thông tin user hiện tại

    let navLinks = [];
    let roleColor = 'grey.800'; // Màu mặc định

    // Chọn đúng danh sách link dựa trên vai trò
    switch (user?.role) {
        case 'ADMIN':
            navLinks = adminLinks;
            roleColor = 'error.main'; // Màu đỏ cho Admin
            break;
        case 'TEACHER':
            navLinks = teacherLinks;
            roleColor = 'info.main'; // Màu xanh dương cho Teacher
            break;
        case 'STUDENT':
            navLinks = studentLinks;
            roleColor = 'success.main'; // Màu xanh lá cho Student
            break;
        default:
            navLinks = [];
    }

    // Style cho NavLink khi được active
    const activeLinkStyle = {
        backgroundColor: 'rgba(0, 0, 0, 0.08)',
        fontWeight: 'bold',
        color: 'primary.main',
    };

    return (
        <Drawer
            variant="permanent" // Luôn hiển thị (theo mockup)
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    borderRight: '1px solid rgba(0, 0, 0, 0.12)' // Thêm đường viền mờ
                },
            }}
        >
            {/* Toolbar rỗng để đẩy nội dung xuống dưới Navbar */}
            <Toolbar />
            <Box sx={{ overflow: 'auto', p: 2 }}>
                {/* Hiển thị vai trò trên Sidebar */}
                <Typography
                    variant="h6"
                    align="center"
                    sx={{
                        mb: 2,
                        fontWeight: 'bold',
                        color: roleColor // Màu theo vai trò
                    }}
                >
                    {user?.role}
                </Typography>

                <List>
                    {navLinks.map((item) => (
                        <ListItem key={item.text} disablePadding>
                            <ListItemButton
                                component={NavLink}
                                to={item.to}
                                // Áp dụng style khi link active
                                style={({ isActive }) =>
                                    isActive ? activeLinkStyle : undefined
                                }
                            >
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
};

export default Sidebar;