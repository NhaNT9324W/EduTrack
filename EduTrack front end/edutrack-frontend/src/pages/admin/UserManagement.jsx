import React, { useState, useEffect } from 'react';
import {
    Container, Box, Typography, Button, CircularProgress, Alert,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    Select, MenuItem, FormControl, InputLabel
} from '@mui/material';
import { getAllUsers, createUser, updateUser, deleteUser } from '../../services/adminService';
import { useAuth } from '../../contexts/AuthContext';

const UserManagement = () => {
    const { user: adminUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State for the modal
    const [open, setOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        fullName: '',
        email: '',
        role: 'STUDENT'
    });

    // Fetch all users on component mount
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message || 'Không thể tải danh sách người dùng.');
        } finally {
            setLoading(false);
        }
    };

    // --- Modal Handlers ---
    const handleOpenCreate = () => {
        setIsEditMode(false);
        setFormData({ username: '', password: '', fullName: '', email: '', role: 'STUDENT' });
        setCurrentUser(null);
        setOpen(true);
        setError(null);
    };

    const handleOpenEdit = (user) => {
        setIsEditMode(true);
        setFormData({
            username: user.username,
            password: '', // Password field is for *changing* it, not displaying it
            fullName: user.fullName,
            email: user.email,
            role: user.role
        });
        setCurrentUser(user);
        setOpen(true);
        setError(null);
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

    // --- CRUD Handlers ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); // Clear modal error before submit

        try {
            if (isEditMode) {
                // Update user
                const updateData = {
                    fullName: formData.fullName,
                    email: formData.email,
                    role: formData.role
                };
                await updateUser(currentUser.id, updateData);
            } else {
                // Create user
                if (!formData.password) {
                    setError("Mật khẩu không được để trống khi tạo mới.");
                    return; // Stop submission
                }
                const createData = {
                    username: formData.username,
                    password: formData.password,
                    fullName: formData.fullName,
                    email: formData.email,
                    role: formData.role
                };
                await createUser(createData);
            }
            fetchUsers(); // Refresh the table
            handleClose(); // Close the modal
        } catch (err) {
            // Set error inside the modal
            setError(err.message || 'Thao tác thất bại. Vui lòng thử lại.');
        }
    };

    const handleDelete = async (userId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
            // Clear page error before attempting delete
            setError(null);
            try {
                await deleteUser(userId);
                fetchUsers();
            } catch (err) {
                // Display delete error on the main page
                setError(err.message || 'Xóa thất bại.');
            }
        }
    };

    // --- Render Logic ---
    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ mt: 0, mb: 4 }}>
                <Box sx={{ textAlign: 'center' }}><CircularProgress /></Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 0, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4" component="h1">
                    Quản lý Người dùng
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleOpenCreate}
                >
                    + Thêm Người Dùng Mới
                </Button>
            </Box>

            {error && !open && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Username</TableCell>
                            <TableCell>Tên đầy đủ</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Vai trò</TableCell>
                            <TableCell align="center">Hành động</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.fullName}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Box
                                        component="span"
                                        sx={{
                                            bgcolor: user.role === 'ADMIN' ? 'error.main' : (user.role === 'TEACHER' ? 'info.main' : 'success.main'),
                                            color: 'white',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.75rem',
                                            fontWeight: 'bold'
                                        }}
                                    >
                                        {user.role}
                                    </Box>
                                </TableCell>
                                <TableCell align="center">
                                    <Button size="small" color="primary" onClick={() => handleOpenEdit(user)} sx={{ mr: 1, fontWeight: 'bold' }}>
                                        Sửa
                                    </Button>
                                    {adminUser?.username !== user.username && (
                                        <Button size="small" color="error" onClick={() => handleDelete(user.id)} sx={{ fontWeight: 'bold' }}>
                                            Xóa
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Dialog (Modal) Thêm/Sửa */}
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{isEditMode ? 'Chỉnh sửa Người dùng' : 'Tạo Người dùng Mới'}</DialogTitle>
                <Box component="form" onSubmit={handleSubmit}>
                    <DialogContent>
                        {error && open && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                        <TextField margin="dense" label="Tên đăng nhập" type="text" fullWidth variant="outlined" name="username" value={formData.username} onChange={handleFormChange} required disabled={isEditMode} sx={{ mb: 2 }} />
                        {!isEditMode ? (
                            <TextField margin="dense" label="Mật khẩu" type="password" fullWidth variant="outlined" name="password" value={formData.password} onChange={handleFormChange} required={!isEditMode} sx={{ mb: 2 }} />
                        ) : (
                            <TextField margin="dense" label="Mật khẩu mới (Để trống nếu không đổi)" type="password" fullWidth variant="outlined" name="password" value={formData.password} onChange={handleFormChange} sx={{ mb: 2 }} helperText="Backend chưa hỗ trợ đổi mật khẩu ở API này." disabled />
                        )}
                        <TextField margin="dense" label="Tên đầy đủ" type="text" fullWidth variant="outlined" name="fullName" value={formData.fullName} onChange={handleFormChange} required sx={{ mb: 2 }} />
                        <TextField margin="dense" label="Email" type="email" fullWidth variant="outlined" name="email" value={formData.email} onChange={handleFormChange} required sx={{ mb: 2 }} />
                        <FormControl fullWidth margin="dense" sx={{ mb: 2 }}>
                            <InputLabel id="role-select-label">Vai trò</InputLabel>
                            <Select labelId="role-select-label" id="role-select" name="role" value={formData.role} label="Vai trò" onChange={handleFormChange} required>
                                <MenuItem value={"STUDENT"}>STUDENT</MenuItem>
                                <MenuItem value={"TEACHER"}>TEACHER</MenuItem>
                                <MenuItem value={"ADMIN"}>ADMIN</MenuItem>
                            </Select>
                        </FormControl>
                    </DialogContent>
                    <DialogActions sx={{ padding: '16px 24px' }}>
                        <Button onClick={handleClose}>Hủy</Button>
                        <Button type="submit" variant="contained">{isEditMode ? 'Cập nhật' : 'Tạo'}</Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </Container>
    );
};

export default UserManagement;