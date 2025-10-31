import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, CircularProgress, Alert,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    TextField, Button
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { getEnrollmentsForCourse, updateGrade } from '../../services/teacherService';

const GradeEntry = () => {
    // 1. Lấy courseId từ URL (ví dụ: /teacher/courses/1/grades)
    const { courseId } = useParams();
    const navigate = useNavigate();

    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [courseName, setCourseName] = useState('');

    // State để lưu điểm số đang được nhập
    // Dùng một object: { enrollmentId_1: 9.5, enrollmentId_2: 8.0 }
    const [grades, setGrades] = useState({});

    // 2. Fetch danh sách sinh viên
    useEffect(() => {
        const fetchEnrollments = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getEnrollmentsForCourse(courseId);
                setEnrollments(data);

                // Lấy tên khóa học từ bản ghi đầu tiên (nếu có)
                if (data.length > 0) {
                    setCourseName(data[0].courseName);
                }

                // Khởi tạo state 'grades' từ dữ liệu tải về
                const initialGrades = {};
                data.forEach(enroll => {
                    initialGrades[enroll.enrollmentId] = enroll.grade || ''; // '' nếu là null
                });
                setGrades(initialGrades);

            } catch (err) {
                setError(err.message || 'Không thể tải danh sách học viên.');
            } finally {
                setLoading(false);
            }
        };

        fetchEnrollments();
    }, [courseId]);

    // 3. Handler khi thay đổi điểm trong ô input
    const handleGradeChange = (enrollmentId, value) => {
        setGrades(prevGrades => ({
            ...prevGrades,
            [enrollmentId]: value
        }));
    };

    // 4. Handler khi nhấn nút "Lưu điểm"
    const handleGradeSubmit = async (enrollmentId) => {
        const gradeValue = parseFloat(grades[enrollmentId]);

        if (isNaN(gradeValue) || gradeValue < 0 || gradeValue > 10) {
            setError(`Điểm cho enrollment ID ${enrollmentId} không hợp lệ. Phải từ 0-10.`);
            return;
        }

        try {
            setError(null); // Xóa lỗi cũ
            await updateGrade({
                enrollmentId: enrollmentId,
                grade: gradeValue
            });

            // Cập nhật lại trạng thái (hoặc có thể fetch lại)
            setEnrollments(prevEnrollments =>
                prevEnrollments.map(e =>
                    e.enrollmentId === enrollmentId ? { ...e, grade: gradeValue, progress: 100 } : e
                )
            );

        } catch (err) {
            setError(err.message || 'Cập nhật điểm thất bại.');
        }
    };


    if (loading) {
        return <Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box>
            <Button onClick={() => navigate(-1)} sx={{ mb: 2 }}>
                &larr; Quay lại
            </Button>
            <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
                Nhập điểm cho khóa học: {courseName}
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Tên Học viên</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Điểm hiện tại</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Nhập điểm mới (0-10)</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Hành động</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {enrollments.length > 0 ? (
                            enrollments.map((enroll) => (
                                <TableRow key={enroll.enrollmentId}>
                                    <TableCell>{enroll.studentName}</TableCell>
                                    <TableCell>{/* Backend DTO chưa có email, sẽ thêm sau */}</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>
                                        {enroll.grade !== null ? enroll.grade.toFixed(1) : 'Chưa có'}
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            type="number"
                                            size="small"
                                            variant="outlined"
                                            value={grades[enroll.enrollmentId] || ''}
                                            onChange={(e) => handleGradeChange(enroll.enrollmentId, e.target.value)}
                                            inputProps={{ step: "0.1", min: "0", max: "10" }}
                                            sx={{ width: '100px' }}
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="small"
                                            onClick={() => handleGradeSubmit(enroll.enrollmentId)}
                                        >
                                            Lưu điểm
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Chưa có học viên nào ghi danh vào khóa học này.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default GradeEntry;