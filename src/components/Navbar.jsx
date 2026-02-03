import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#1a237e' }}>
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'white', fontWeight: 'bold' }}>
          RealEstatePro
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">Home</Button>
          {!user && <Button color="inherit" component={Link} to="/login">Login</Button>}
          
          {user && (
            <>
              {user.role === 'buyer' && <Button color="inherit" component={Link} to="/buyer-dashboard">Dashboard</Button>}
              {user.role === 'seller' && <Button color="inherit" component={Link} to="/seller-dashboard">Seller Panel</Button>}
              {user.role === 'admin' && <Button color="inherit" component={Link} to="/admin">Admin</Button>}
              <Button color="inherit" onClick={handleLogout} sx={{ ml: 2, bgcolor: 'rgba(255,255,255,0.1)' }}>Logout</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
export default Navbar;