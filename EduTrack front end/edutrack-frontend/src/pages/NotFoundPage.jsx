import React from 'react';
import { Typography, Container, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

function NotFoundPage() {
    return (
        <Container sx={{ textAlign: 'center', mt: 10 }}>
            <Typography variant="h1" color="error">
                404
            </Typography>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Không tìm thấy trang
            </Typography>
            <Link component={RouterLink} to="/">
                Quay về trang chủ
            </Link>
        </Container>
    );
}

export default NotFoundPage; // <-- Dòng này để sửa lỗi