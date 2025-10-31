import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, CircularProgress, Alert,
    Grid, Card, CardContent, CardActions, Button,
    // THÊM: Import các component cho Modal
    Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
// SỬA: Import thêm updateMyCourse
import { getMyCourses, updateMyCourse } from '../../services/teacherService';
import { useAuth } from '../../contexts/AuthContext';

const MyCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useAuth();

    // --- STATE MỚI: Cho Modal Sửa ---
    const [open, setOpen] = useState(false);
    const [currentCourse, setCurrentCourse] = useState(null);
    const [formData, setFormData] = useState({
        courseName: '',
        description: ''
    });
    const [modalError, setModalError] = useState(null);

    // --- Logic Fetch (Giữ nguyên) ---
    useEffect(() => {
        if (user) {
            fetchCourses();
        }
    }, [user]);

    const fetchCourses = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getMyCourses();
            setCourses(data);
        } catch (err) {
            setError(err.message || 'Không thể tải danh sách khóa học.');
        } finally {
            setLoading(false);
        }
    };

    // --- HANDLERS MỚI: Cho Modal Sửa ---
    const handleOpenEdit = (course) => {
        setCurrentCourse(course);
        setFormData({
            courseName: course.courseName,
            description: course.description
        });
        setModalError(null);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setModalError(null);

        try {
            await updateMyCourse(currentCourse.id, formData);
            fetchCourses(); // Tải lại danh sách khóa học
            handleClose(); // Đóng modal
        } catch (err) {
            setModalError(err.message || 'Cập nhật thất bại.');
        }
    };

    // --- Render Logic ---
    if (loading) {
        return <Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box>
            <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
                Khóa học của tôi
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Grid container spacing={3}>
                {courses.length > 0 ? (
                    courses.map((course) => (
                        <Grid item xs={12} sm={6} md={4} key={course.id}>
                            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                                        {course.courseName}
                                    </Typography>
                                    <Typography>
                                        {course.description || 'Chưa có mô tả.'}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                                        (Số lượng học viên sẽ hiển thị ở đây)
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        component={RouterLink}
                                        to={`/teacher/courses/${course.id}/grades`}
                                    >
                                        Xem & Nhập điểm
                                    </Button>
                                    {/* THÊM NÚT SỬA */}
                                    <Button
                                        size="small"
                                        color="primary"
                                        onClick={() => handleOpenEdit(course)}
                                    >
                                        Sửa
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                ) : (
                    <Grid item xs={12}>
                        <Typography>Bạn chưa được phân công dạy khóa học nào.</Typography>
                    </Grid>
                )}
            </Grid>

            {/* MODAL SỬA KHÓA HỌC */}
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>Chỉnh sửa Khóa học</DialogTitle>
                <Box component="form" onSubmit={handleSubmit}>
                    <DialogContent>
                        {modalError && <Alert severity="error" sx={{ mb: 2 }}>{modalError}</Alert>}

                        <TextField
                            autoFocus
                            margin="dense"
                            label="Tên khóa học"
                            type="text"
                            fullWidth
                            variant="outlined"
                            name="courseName"
                            value={formData.courseName}
                            onChange={handleFormChange}
                            required
                            sx={{ mb: 2 }}
                        />
                        <TextField
                            margin="dense"
                            label="Mô tả"
                            type="text"
                            fullWidth
                            variant="outlined"
                            name="description"
                            value={formData.description}
                            onChange={handleFormChange}
                            multiline
                            rows={4}
                            sx={{ mb: 2 }}
                        />
                    </DialogContent>
                    <DialogActions sx={{ padding: '16px 24px' }}>
                        <Button onClick={handleClose}>Hủy</Button>
                        <Button type="submit" variant="contained">Cập nhật</Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </Box>
    );
};

export default MyCourses;