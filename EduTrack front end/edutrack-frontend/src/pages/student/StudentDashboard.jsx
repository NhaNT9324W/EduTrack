import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Grid, Paper, CircularProgress, Alert } from '@mui/material';
import { getMyEnrollments } from '../../services/studentService';
import { useAuth } from '../../contexts/AuthContext';

// Component Card thống kê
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

const StudentDashboard = () => {
    const { user } = useAuth();
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Tính toán thống kê
    const [stats, setStats] = useState({
        totalCourses: 0,
        completedCourses: 0,
        averageGrade: null
    });

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getMyEnrollments();
                setEnrollments(data);

                // Tính toán
                const totalCourses = data.length;
                const gradedCourses = data.filter(e => e.grade !== null && e.grade !== undefined);
                const completedCourses = gradedCourses.length;

                let averageGrade = null;
                if (completedCourses > 0) {
                    const sum = gradedCourses.reduce((acc, curr) => acc + curr.grade, 0);
                    averageGrade = (sum / completedCourses).toFixed(1); // Làm tròn 1 chữ số
                }

                setStats({ totalCourses, completedCourses, averageGrade });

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
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="Khóa học đã đăng ký"
                        value={stats.totalCourses}
                        color="primary"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="Khóa học hoàn thành"
                        value={stats.completedCourses}
                        color="success"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="Điểm trung bình"
                        value={stats.averageGrade || 'N/A'}
                        color="warning"
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default StudentDashboard;