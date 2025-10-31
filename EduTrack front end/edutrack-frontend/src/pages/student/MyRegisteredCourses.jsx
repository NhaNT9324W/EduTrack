import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, CircularProgress, Alert,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material';
import { getMyEnrollments } from '../../services/studentService';

const MyRegisteredCourses = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch dữ liệu khi trang được tải
    useEffect(() => {
        const fetchEnrollments = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getMyEnrollments();
                setEnrollments(data);
            } catch (err) {
                setError(err.message || 'Không thể tải dữ liệu khóa học.');
            } finally {
                setLoading(false);
            }
        };

        fetchEnrollments();
    }, []);

    // Hàm helper để hiển thị điểm
    const formatGrade = (grade) => {
        if (grade === null || grade === undefined) {
            return 'Chưa có điểm';
        }
        return grade.toFixed(1); // Làm tròn 1 chữ số thập phân
    };

    // Hàm helper để hiển thị trạng thái
    const getStatus = (grade) => {
        return (grade !== null && grade !== undefined) ? 'Hoàn thành' : 'Đang học';
    };

    if (loading) {
        return <Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        // Container đã được cung cấp bởi MainLayout,
        // nhưng chúng ta có thể dùng Box hoặc Fragment
        <Box>
            <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
                Khóa học của tôi
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Tên khóa học</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Giáo viên</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Điểm số</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Trạng thái</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Tiến độ (%)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {enrollments.length > 0 ? (
                            enrollments.map((enroll) => (
                                <TableRow key={enroll.enrollmentId}>
                                    <TableCell>{enroll.courseName}</TableCell>
                                    <TableCell>{enroll.teacherName}</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {formatGrade(enroll.grade)}
                                    </TableCell>
                                    <TableCell>{getStatus(enroll.grade)}</TableCell>
                                    <TableCell>{enroll.progress || 0}%</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Bạn chưa đăng ký khóa học nào.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default MyRegisteredCourses;