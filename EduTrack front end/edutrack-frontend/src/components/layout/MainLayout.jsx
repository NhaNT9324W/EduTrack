import React from 'react';
import { Box, Container } from '@mui/material'; // Bỏ Toolbar
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar'; // Import Sidebar

const MainLayout = () => {
    return (
        // SỬA: Layout flex-row
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>

            {/* 1. Sidebar (luôn ở bên trái) */}
            <Sidebar />

            {/* 2. Khu vực nội dung (bên phải) */}
            <Box
                component="main"
                sx={{
                    display: 'flex',
                    flexDirection: 'column', // Xếp chồng Navbar và Nội dung
                    flexGrow: 1, // Chiếm hết phần còn lại
                    backgroundColor: (theme) => theme.palette.grey[100], // Nền xám
                    overflow: 'auto' // Cho phép cuộn nếu nội dung dài
                }}
            >
                {/* Navbar (nằm trong khu vực nội dung, ở trên cùng) */}
                <Navbar />

                {/* Nội dung trang (căn giữa) */}
                <Container
                    maxWidth="lg"
                    sx={{
                        mt: 4, // margin-top 4 (thay cho Toolbar)
                        mb: 4  // margin-bottom 4
                    }}
                >
                    <Outlet />
                </Container>
            </Box>
        </Box>
    );
};
export default MainLayout;