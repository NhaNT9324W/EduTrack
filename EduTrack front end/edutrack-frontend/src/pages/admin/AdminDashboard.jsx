import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Paper, CircularProgress, Alert } from '@mui/material';
import { getAllUsers } from '../../services/adminService';
import { getAllCourses } from '../../services/courseService';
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

const AdminDashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalCourses: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            setError(null);
            try {
                // Gọi song song 2 API
                const [usersData, coursesData] = await Promise.all([
                    getAllUsers(),
                    getAllCourses()
                ]);

                setStats({
                    totalUsers: usersData.length,
                    totalCourses: coursesData.length
                });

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
                        title="Tổng số Người dùng"
                        value={stats.totalUsers}
                        color="primary"
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <StatCard
                        title="Tổng số Khóa học"
                        value={stats.totalCourses}
                        color="info"
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default AdminDashboard;