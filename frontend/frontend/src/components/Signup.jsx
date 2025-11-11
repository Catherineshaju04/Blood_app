import React, { useState } from 'react';
import './Login.css'; // Keep same CSS
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'user' // default user; you can add a dropdown if needed
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:3004/signup", formData);
      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      alert("Signup failed: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="login-container">
      <Box className="login-box">
        <Typography variant="h4" gutterBottom>
          Sign Up
        </Typography>

        <TextField
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />

        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />
        <select name="role" onChange={handleChange} value={formData.role}>
            <option value="user">User</option>
              <option value="admin">Admin</option>
        </select>

        <Button variant="contained" color="error" fullWidth onClick={handleSubmit}>
          Sign Up
        </Button>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Already have an account? <a href="/">Login</a>
        </Typography>
      </Box>
    </div>
  );
};

export default Signup;