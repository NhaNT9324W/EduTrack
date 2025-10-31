import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        // SỬA: Dùng position="static" (mặc định) và bỏ width/ml
        <AppBar
            position="static"
            sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
            elevation={1}
        >
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>

                {/* THÊM LẠI LOGO EDUSTRACK (LINK VỀ TRANG CHỦ) */}
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/" // Link về trang chủ public (/)
                    sx={{
                        color: 'white',
                        textDecoration: 'none',
                        fontWeight: 'bold'
                    }}
                >
                    EduTrack
                </Typography>

                <Box>
                    {user ? (
                        <>
                            <Typography component="span" sx={{ mr: 2 }}>
                                Chào, {user.fullName || user.username} ({user.role})
                            </Typography>
                            <Button color="inherit" onClick={handleLogout} sx={{ fontWeight: 'bold' }}>
                                Đăng xuất
                            </Button>
                        </>
                    ) : (
                        <Button color="inherit" component={RouterLink} to="/login" sx={{ fontWeight: 'bold' }}>
                            Đăng nhập
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};
export default Navbar;