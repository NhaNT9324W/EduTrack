import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, CircularProgress, Alert,
    Grid, Card, CardContent, Button, CardActions, AppBar, Toolbar
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { getAllCourses } from '../services/courseService';
import { useAuth } from '../contexts/AuthContext';

// Navbar công khai (cho Guest)
const PublicNavbar = ({ isAuthenticated, user, logout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Hàm xử lý khi nhấn "Vào Dashboard"
    const handleDashboardClick = () => {
        if (!user) return;
        switch (user.role) {
            case 'ADMIN':
                navigate('/admin');
                break;
            case 'TEACHER':
                navigate('/teacher');
                break;
            case 'STUDENT':
                navigate('/student');
                break;
            default:
                navigate('/');
        }
    };

    return (
        <AppBar position="static" elevation={1}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/"
                    sx={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}
                >
                    EduTrack
                </Typography>
                <Box>
                    {isAuthenticated ? (
                        <>
                            {/* SỬA: THÊM LỜI CHÀO VÀO ĐÂY */}
                            <Typography component="span" sx={{ mr: 2 }}>
                                Chào, {user.fullName || user.username} ({user.role})
                            </Typography>

                            <Button
                                color="inherit"
                                onClick={handleDashboardClick}
                                sx={{ fontWeight: 'bold', border: '1px solid white' }} // Thêm border để nổi bật
                            >
                                Vào Dashboard
                            </Button>
                            <Button color="inherit" onClick={handleLogout} sx={{ fontWeight: 'bold', ml: 1 }}>
                                Đăng xuất
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" component={RouterLink} to="/login" sx={{ fontWeight: 'bold' }}>
                                Đăng nhập
                            </Button>
                            <Button color="inherit" component={RouterLink} to="/register" sx={{ fontWeight: 'bold', ml: 1 }}>
                                Đăng ký
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};


const HomePage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isAuthenticated, user, logout } = useAuth(); // Lấy trạng thái auth

    useEffect(() => {
        const fetchCourses = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getAllCourses(); // API này giờ đã public
                setCourses(data);
            } catch (err) {
                setError(err.message || 'Không thể tải danh sách khóa học.');
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    if (loading) {
        // Tạm thời hiển thị Navbar ngay cả khi đang tải
        return (
            <Box>
                <PublicNavbar isAuthenticated={isAuthenticated} user={user} logout={logout} />
                <Container maxWidth="lg" sx={{ textAlign: 'center', mt: 10 }}>
                    <CircularProgress />
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ backgroundColor: (theme) => theme.palette.grey[100], minHeight: '100vh' }}>
            {/* Hiển thị Navbar công khai */}
            <PublicNavbar isAuthenticated={isAuthenticated} user={user} logout={logout} />

            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h3" component="h1" sx={{ mb: 1, textAlign: 'center', fontWeight: 'bold' }}>
                    Khám phá các khóa học
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                <Grid container spacing={3} sx={{ mt: 2 }}>
                    {courses.length > 0 ? (
                        courses.map((course) => (
                            <Grid item xs={12} sm={6} md={4} key={course.id}>
                                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                                            {course.courseName}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                            Giáo viên: {course.teacherName || 'Chưa gán'}
                                        </Typography>
                                        <Typography>
                                            {course.description?.substring(0, 100) || 'Chưa có mô tả.'}{course.description?.length > 100 ? '...' : ''}
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        {/* Chỉ hiển thị nút này nếu CHƯA đăng nhập */}
                                        {!isAuthenticated && (
                                            <Button
                                                size="small"
                                                variant="contained"
                                                component={RouterLink}
                                                to="/register"
                                            >
                                                Đăng ký ngay
                                            </Button>
                                        )}
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))
                    ) : (
                        <Grid item xs={12}>
                            <Typography>Hiện chưa có khóa học nào.</Typography>
                        </Grid>
                    )}
                </Grid>
            </Container>
        </Box>
    );
};

export default HomePage;