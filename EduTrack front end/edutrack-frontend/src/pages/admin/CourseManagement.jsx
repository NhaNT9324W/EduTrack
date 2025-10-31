import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Button, Box, CircularProgress, Alert,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    Select, MenuItem, FormControl, InputLabel,
    List, ListItem, ListItemButton, ListItemIcon, Checkbox, ListItemText
} from '@mui/material';
import {
    getAllCourses,
    createCourse,
    updateCourse,
    deleteCourse
} from '../../services/courseService';
import { getAllUsers, enrollStudentsBatch } from '../../services/adminService';

const CourseManagement = () => {
    // --- State ---
    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State cho modal Thêm/Sửa Khóa học
    const [open, setOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentCourse, setCurrentCourse] = useState(null);
    const [formData, setFormData] = useState({
        courseName: '',
        description: '',
        teacherId: ''
    });

    // State cho modal Ghi danh
    const [enrollModalOpen, setEnrollModalOpen] = useState(false);
    const [selectedStudentIds, setSelectedStudentIds] = useState({});
    const [enrollError, setEnrollError] = useState(null);


    // --- Logic (Hooks, Handlers) ---
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [coursesData, usersData] = await Promise.all([
                getAllCourses(),
                getAllUsers()
            ]);
            setCourses(coursesData);
            const teacherList = usersData.filter(user => user.role === 'TEACHER');
            const studentList = usersData.filter(user => user.role === 'STUDENT');
            setTeachers(teacherList);
            setStudents(studentList);
        } catch (err) {
            setError(err.message || 'Không thể tải dữ liệu.');
        } finally {
            setLoading(false);
        }
    };

    // --- Handlers cho Modal Thêm/Sửa Khóa học ---
    const handleOpenCreate = () => {
        setIsEditMode(false);
        setFormData({ courseName: '', description: '', teacherId: '' });
        setCurrentCourse(null);
        setOpen(true);
        setError(null);
        setEnrollError(null);
    };

    const handleOpenEdit = (course) => {
        setIsEditMode(true);
        setFormData({
            courseName: course.courseName,
            description: course.description,
            teacherId: course.teacherId || ''
        });
        setCurrentCourse(course);
        setOpen(true);
        setError(null);
        setEnrollError(null);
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
        setError(null);
        if (formData.teacherId === '') {
            setError("Vui lòng chọn một giáo viên.");
            return;
        }
        const courseData = {
            courseName: formData.courseName,
            description: formData.description,
            teacherId: parseInt(formData.teacherId, 10)
        };
        try {
            if (isEditMode) {
                await updateCourse(currentCourse.id, courseData);
            } else {
                await createCourse(courseData);
            }
            fetchData();
            handleClose();
        } catch (err) {
            setError(err.message || 'Thao tác thất bại.');
        }
    };

    const handleDelete = async (courseId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa khóa học này?')) {
            setError(null);
            try {
                await deleteCourse(courseId);
                fetchData();
            } catch (err) {
                setError(err.message || 'Xóa thất bại.');
            }
        }
    };

    // --- Handlers cho Modal Ghi danh ---
    const handleOpenEnroll = (course) => {
        setCurrentCourse(course);
        setSelectedStudentIds({});
        setEnrollError(null);
        setEnrollModalOpen(true);
        setError(null);
    };

    const handleCloseEnroll = () => {
        setEnrollModalOpen(false);
    };

    const handleToggleStudent = (studentId) => {
        setSelectedStudentIds((prevSelected) => {
            const newSelected = { ...prevSelected };
            if (newSelected[studentId]) {
                delete newSelected[studentId];
            } else {
                newSelected[studentId] = true;
            }
            return newSelected;
        });
    };

    const handleEnrollSubmit = async (e) => {
        e.preventDefault();
        setEnrollError(null);
        const studentIdsArray = Object.keys(selectedStudentIds).map(id => parseInt(id, 10));

        if (studentIdsArray.length === 0) {
            setEnrollError("Vui lòng chọn ít nhất một học viên.");
            return;
        }

        try {
            await enrollStudentsBatch({
                courseId: currentCourse.id,
                studentIds: studentIdsArray
            });
            handleCloseEnroll();
        } catch (err) {
            setEnrollError(err.message || 'Ghi danh thất bại. (Backend đã tự động bỏ qua các học viên bị trùng)');
        }
    };


    // --- Render Logic ---
    if (loading) {
        return <Container maxWidth="lg" sx={{ mt: 0, mb: 4 }}><Box sx={{ textAlign: 'center' }}><CircularProgress /></Box></Container>;
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 0, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4" component="h1">
                    Quản lý Khóa học
                </Typography>
                <Button variant="contained" color="primary" onClick={handleOpenCreate}>
                    + Thêm Khóa Học Mới
                </Button>
            </Box>

            {error && !open && !enrollModalOpen && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Tên khóa học</TableCell>
                            <TableCell>Mô tả</TableCell>
                            <TableCell>Giáo viên</TableCell>
                            <TableCell align="center">Hành động</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {courses.map((course) => (
                            <TableRow key={course.id}>
                                <TableCell sx={{ fontWeight: 'bold' }}>{course.courseName}</TableCell>
                                <TableCell>{course.description?.substring(0, 100) || 'N/A'}{course.description?.length > 100 ? '...' : ''}</TableCell>
                                <TableCell>{course.teacherName || 'Chưa gán'}</TableCell>
                                <TableCell align="center">
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="success"
                                        onClick={() => handleOpenEnroll(course)}
                                        sx={{ mr: 1, fontWeight: 'bold' }}
                                    >
                                        Ghi danh
                                    </Button>
                                    <Button size="small" color="primary" onClick={() => handleOpenEdit(course)} sx={{ mr: 1, fontWeight: 'bold' }}>
                                        Sửa
                                    </Button>
                                    <Button size="small" color="error" onClick={() => handleDelete(course.id)} sx={{ fontWeight: 'bold' }}>
                                        Xóa
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Modal Thêm/Sửa Khóa học */}
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{isEditMode ? 'Chỉnh sửa Khóa học' : 'Tạo Khóa học Mới'}</DialogTitle>
                <Box component="form" onSubmit={handleSubmit}>
                    <DialogContent>
                        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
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
                        <FormControl fullWidth margin="dense" sx={{ mb: 2 }} required>
                            <InputLabel id="teacher-select-label">Giáo viên</InputLabel>
                            <Select
                                labelId="teacher-select-label"
                                id="teacher-select"
                                name="teacherId"
                                value={formData.teacherId}
                                label="Giáo viên"
                                onChange={handleFormChange}
                            >
                                <MenuItem value="">
                                    <em>Vui lòng chọn một giáo viên</em>
                                </MenuItem>
                                {teachers.length > 0 ? (
                                    teachers.map((teacher) => (
                                        <MenuItem key={teacher.id} value={teacher.id}>
                                            {teacher.fullName} ({teacher.username})
                                        </MenuItem>
                                    ))
                                ) : (
                                    <MenuItem disabled>Không tìm thấy giáo viên nào</MenuItem>
                                )}
                            </Select>
                        </FormControl>
                    </DialogContent>
                    <DialogActions sx={{ padding: '16px 24px' }}>
                        <Button onClick={handleClose}>Hủy</Button>
                        <Button type="submit" variant="contained">{isEditMode ? 'Cập nhật' : 'Tạo'}</Button>
                    </DialogActions>
                </Box>
            </Dialog>

            {/* MODAL MỚI: Ghi danh Học viên */}
            <Dialog open={enrollModalOpen} onClose={handleCloseEnroll} maxWidth="xs" fullWidth>
                <DialogTitle>Ghi danh cho: {currentCourse?.courseName}</DialogTitle>
                <Box component="form" onSubmit={handleEnrollSubmit}>
                    <DialogContent>
                        {enrollError && <Alert severity="error" sx={{ mb: 2 }}>{enrollError}</Alert>}

                        <Typography variant="body2" sx={{ mb: 1 }}>
                            Chọn học viên để thêm vào lớp:
                        </Typography>

                        <Paper sx={{ maxHeight: 300, overflow: 'auto', border: '1px solid #ddd' }}>
                            <List dense>
                                {students.length > 0 ? (
                                    students.map((student) => {
                                        const isSelected = !!selectedStudentIds[student.id];
                                        return (
                                            <ListItem
                                                key={student.id}
                                                disablePadding
                                                onClick={() => handleToggleStudent(student.id)}
                                            >
                                                <ListItemButton>
                                                    <ListItemIcon>
                                                        <Checkbox
                                                            edge="start"
                                                            checked={isSelected}
                                                            tabIndex={-1}
                                                            disableRipple
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={student.fullName}
                                                        secondary={student.username}
                                                    />
                                                </ListItemButton>
                                            </ListItem>
                                        );
                                    })
                                ) : (
                                    <ListItem>
                                        <ListItemText primary="Không có học viên nào trong hệ thống." />
                                    </ListItem>
                                )}
                            </List>
                        </Paper>
                    </DialogContent>
                    <DialogActions sx={{ padding: '16px 24px' }}>
                        <Button onClick={handleCloseEnroll}>Hủy</Button>
                        <Button type="submit" variant="contained">Ghi danh (Đã chọn)</Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </Container>
    );
};

export default CourseManagement;