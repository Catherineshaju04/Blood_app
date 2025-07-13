import React, { useState } from 'react';
import './Login.css';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:3004/login", loginData);

      const { fullName, role } = res.data;

      // Store user info in localStorage
      localStorage.setItem("user", JSON.stringify({ fullName, role }));

      alert("Login successful!");

      // Navigate based on role
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/h");
      }

    } catch (err) {
      alert("Login failed: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="login-container">
      <Box className="login-box">
        <Typography variant="h4" gutterBottom>
          Login
        </Typography>

        <TextField
          label="Email"
          name="email"
          value={loginData.email}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          value={loginData.password}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />

        <Button variant="contained" color="error" fullWidth onClick={handleSubmit}>
          Login
        </Button>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Don't have an account? <a href="/signup">Sign Up</a>
        </Typography>
      </Box>
    </div>
  );
};

export default Login;