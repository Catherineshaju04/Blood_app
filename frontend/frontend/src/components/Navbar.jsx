import React from 'react';
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const isLoggedIn = !!localStorage.getItem('token'); // You can also use context
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
const user = JSON.parse(localStorage.getItem("user"));


  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: 'rgba(240,52,52,0.5)',
          boxShadow: 'none',
          backdropFilter: 'blur(4px)',
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ ml: 2 }}>
  {user?.fullName}
</Typography>
          <Typography variant="h4" sx={{ flexGrow: 1 }} align="left">
            LifeLink
          </Typography>

          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/about">About</Button>
          <Button color="inherit" component={Link} to="/contact">Contact</Button>

          {!isLoggedIn && <Button color="inherit" component={Link} to="/login">Login</Button>}

          {isLoggedIn && (
            <>
              <Button color="inherit" component={Link} to="/register">Register</Button>
              <Button color="inherit" component={Link} to="/finddonor">Find a Donor</Button>
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
