import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { GlobalStyles } from '@mui/material';
import { Box } from '@mui/material';
// Import AuthProvider
import { AuthProvider } from './contexts/AuthContext';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
  },
});

// Giữ lại style quan trọng cho html, body, #root
const globalStylesFix = (
  <GlobalStyles styles={{
    'html, body': {
      height: '100%',
      margin: 0,
      padding: 0,
      backgroundColor: '#f6f5f7', // Nền xám cho body
    },
    '#root': {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
    }
  }} />
);


function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      {globalStylesFix}
      {/* Bọc BrowserRouter bằng AuthProvider */}
      <AuthProvider>
        <BrowserRouter>
          {/* Box này chỉ cần co giãn */}
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1, // Cho phép nó chiếm hết không gian còn lại
          }}>
            <AppRoutes />
          </Box>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;