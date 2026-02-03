import React from 'react';
import { Container, Paper, Typography, Button, Stack } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import GoogleIcon from '@mui/icons-material/Google';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    navigate(role === 'admin' ? '/admin' : role === 'seller' ? '/seller-dashboard' : '/');
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>Sign In</Typography>
        <Typography color="text.secondary" >Mock Google OAuth</Typography>
        
        <Stack spacing={2}>
          <Button variant="outlined" startIcon={<GoogleIcon />} onClick={() => handleLogin('buyer')}>
            Login as Buyer
          </Button>
          <Button variant="outlined" startIcon={<GoogleIcon />} color="secondary" onClick={() => handleLogin('seller')}>
            Login as Seller
          </Button>
          <Button variant="outlined" startIcon={<GoogleIcon />} color="error" onClick={() => handleLogin('admin')}>
            Login as Admin
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};
export default Login;