import React from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { register, login } from '../services/authService';
import { Box, TextField, Button, Typography, Link, Alert } from '@mui/material';
import './AuthPage.css';

// Component con SignInForm
const SignInForm = ({ onSubmit, onChange, data, error }) => (
    <Box component="form" onSubmit={onSubmit} sx={{ background: '#fff', display: 'flex', flexDirection: 'column', padding: '0 50px', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>Đăng nhập</Typography>
        <TextField margin="dense" size="small" required fullWidth id="username-login" label="Tên đăng nhập" name="username" value={data.username} onChange={onChange} />
        <TextField margin="dense" size="small" required fullWidth id="password-login" label="Mật khẩu" name="password" type="password" value={data.password} onChange={onChange} />
        {error && <Alert severity="error" sx={{ mt: 1, width: '100%', fontSize: '0.8rem' }}>{error}</Alert>}
        <Button type="submit" variant="contained" sx={{ mt: 2, mb: 2, borderRadius: 20, padding: '12px 45px' }}>Đăng Nhập</Button>

        {/* THÊM NÚT QUAY LẠI TRANG CHỦ */}
        <Link component={RouterLink} to="/" variant="body2">
            &larr; Quay về trang chủ
        </Link>
    </Box>
);

// Component con SignUpForm
const SignUpForm = ({ onSubmit, onChange, data, error }) => (
    <Box component="form" onSubmit={onSubmit} sx={{ background: '#fff', display: 'flex', flexDirection: 'column', padding: '0 50px', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>Tạo tài khoản</Typography>
        <TextField margin="dense" size="small" required fullWidth id="username-reg" label="Tên đăng nhập" name="username" value={data.username} onChange={onChange} />
        <TextField margin="dense" size="small" required fullWidth id="fullName-reg" label="Tên đầy đủ" name="fullName" value={data.fullName} onChange={onChange} />
        <TextField margin="dense" size="small" required fullWidth id="email-reg" label="Email" name="email" type="email" value={data.email} onChange={onChange} />
        <TextField margin="dense" size="small" required fullWidth id="password-reg" label="Mật khẩu" name="password" type="password" value={data.password} onChange={onChange} />
        {error && <Alert severity="error" sx={{ mt: 1, width: '100%', fontSize: '0.8rem' }}>{error}</Alert>}
        <Button type="submit" variant="contained" sx={{ mt: 2, mb: 2, borderRadius: 20, padding: '12px 45px' }}>Đăng Ký</Button>

        {/* THÊM NÚT QUAY LẠI TRANG CHỦ */}
        <Link component={RouterLink} to="/" variant="body2">
            &larr; Quay về trang chủ
        </Link>
    </Box>
);


function AuthPage() {
    // State và Effect giữ nguyên
    const [isSignUpActive, setIsSignUpActive] = React.useState(false);
    const [registerData, setRegisterData] = React.useState({ username: '', password: '', fullName: '', email: '' });
    const [registerError, setRegisterError] = React.useState(null);
    const [loginData, setLoginData] = React.useState({ username: '', password: '' });
    const [loginError, setLoginError] = React.useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    React.useEffect(() => {
        if (location.pathname === '/register') { setIsSignUpActive(true); }
        else { setIsSignUpActive(false); }
    }, [location]);

    // Handlers giữ nguyên
    const handleRegisterChange = (e) => setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    const handleRegisterSubmit = async (e) => {
        e.preventDefault(); setRegisterError(null);
        try { await register(registerData); setIsSignUpActive(false); navigate('/login'); }
        catch (err) { setRegisterError(err.response?.data || 'Đăng ký thất bại.'); }
    };
    const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });
    const handleLoginSubmit = async (e) => {
        e.preventDefault(); setLoginError(null);
        try {
            const userData = await login(loginData);
            // Điều hướng theo vai trò
            switch (userData.role) {
                case 'ADMIN': navigate('/admin'); break;
                case 'TEACHER': navigate('/teacher'); break;
                case 'STUDENT': navigate('/student'); break;
                default: navigate('/');
            }
        }
        catch (err) { setLoginError('Tên đăng nhập hoặc mật khẩu không chính xác.'); }
    };
    const handleSignUpClick = () => { setIsSignUpActive(true); navigate('/register'); };
    const handleSignInClick = () => { setIsSignUpActive(false); navigate('/login'); };

    return (
        // Dùng Box làm lớp bọc ngoài cùng để căn giữa (đã sửa ở bước trước)
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexGrow: 1,
                p: 3,
                boxSizing: 'border-box'
            }}
        >
            {/* Đây là .auth-container */}
            <div className={`auth-container ${isSignUpActive ? "right-panel-active" : ""}`} id="container">

                {/* FORM ĐĂNG KÝ */}
                <div className="form-container sign-up-container">
                    <SignUpForm
                        onSubmit={handleRegisterSubmit}
                        onChange={handleRegisterChange}
                        data={registerData}
                        error={registerError}
                    />
                </div>

                {/* FORM ĐĂNG NHẬP */}
                <div className="form-container sign-in-container">
                    <SignInForm
                        onSubmit={handleLoginSubmit}
                        onChange={handleLoginChange}
                        data={loginData}
                        error={loginError}
                    />
                </div>

                {/* OVERLAY */}
                <div className="overlay-container">
                    <div className="overlay">
                        <div className="overlay-panel overlay-left">
                            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>Chào mừng trở lại!</Typography>
                            <Typography sx={{ mb: 3 }}>Đã có tài khoản? <br /> Đăng nhập để tiếp tục nhé.</Typography>
                            <button className="ghost-button" onClick={handleSignInClick}>Đăng Nhập</button>
                        </div>
                        <div className="overlay-panel overlay-right">
                            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>Chào mừng bạn!</Typography>
                            <Typography sx={{ mb: 3 }}>Chưa có tài khoản? <br /> Hãy đăng ký để tham gia cùng chúng tôi.</Typography>
                            <button className="ghost-button" onClick={handleSignUpClick}>Đăng Ký</button>
                        </div>
                    </div>
                </div>

            </div> {/* Đóng .auth-container */}
        </Box> // Đóng Box MUI bao ngoài
    );
}

// Cần import useAuth ở trên cùng
import { useAuth } from '../contexts/AuthContext';

export default AuthPage;