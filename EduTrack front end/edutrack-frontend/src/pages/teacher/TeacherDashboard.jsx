import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Grid, Paper, CircularProgress, Alert } from '@mui/material';
import { getMyCourses, getEnrollmentsForCourse } from '../../services/teacherService';
import { useAuth } from '../../contexts/AuthContext';

// Tái sử dụng Component Card thống kê
const StatCard = ({ title, value, color }) => (
    <Paper
        elevation={3}
        sx={{
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: 150,
            backgroundColor: color ? `${color}.main` : 'primary.main',
            color: 'white'
        }}
    >
        <Typography variant="h3" component="div" sx={{ fontWeight: 'bold' }}>
            {value}
        </Typography>
        <Typography variant="h6" component="div">
            {title}
        </Typography>
    </Paper>
);

const TeacherDashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({
        totalCourses: 0,
        totalStudents: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            setError(null);
            try {
                // 1. Lấy danh sách các khóa học của giáo viên
                const courses = await getMyCourses();
                const totalCourses = courses.length;

                // 2. Lấy tổng số học viên
                let totalStudents = 0;
                if (totalCourses > 0) {
                    // Gọi API lấy danh sách học viên cho TỪNG khóa học
                    const enrollmentPromises = courses.map(course =>
                        getEnrollmentsForCourse(course.id)
                    );
                    const allEnrollments = await Promise.all(enrollmentPromises);

                    // Tính tổng số lượt ghi danh (có thể trùng lặp nếu 1 SV học nhiều khóa)
                    totalStudents = allEnrollments.reduce((acc, currentList) => acc + currentList.length, 0);

                    // (Cách tính chính xác hơn là đếm
                    // số studentId duy nhất, nhưng tạm thời
                    // đếm tổng số lượt ghi danh)
                }

                setStats({ totalCourses, totalStudents });

            } catch (err) {
                setError(err.message || 'Không thể tải dữ liệu dashboard.');
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Chào mừng trở lại, {user.fullName || user.username}!
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <StatCard
                        title="Khóa học đang dạy"
                        value={stats.totalCourses}
                        color="primary"
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <StatCard
                        title="Tổng số học viên"
                        value={stats.totalStudents}
                        color="info"
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default TeacherDashboard;