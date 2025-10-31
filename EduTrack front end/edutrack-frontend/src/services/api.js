import axios from 'axios';

// Lấy Base URL từ file .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Tạo một Axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

/*
 * (Chúng ta sẽ thêm logic "interceptor" ở đây sau)
 * Logic này sẽ tự động đính kèm JWT token vào header
 * của mọi request sau khi người dùng đăng nhập.
 */

export default api;