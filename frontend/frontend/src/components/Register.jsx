import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormControlLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    email: '',
    phone: '',
    bloodGroup: '',
    address: '',
    willingToDonate: '',
    password: '',
    confirmPassword: '',
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post('http://localhost:3005/register', formData);
      alert(res.data);
      setFormData({
        fullName: '',
        age: '',
        gender: '',
        email: '',
        phone: '',
        bloodGroup: '',
        address: '',
        willingToDonate: '',
        password: '',
        confirmPassword: '',
      });
    } catch (err) {
      alert("Registration failed: " + (err.response?.data || err.message));
    }
  };

  return (
    <Box
      component="form"
      onSubmit={submitHandler}
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mt: 4,
        p: 4,
        boxShadow: 3,
        borderRadius: 3,
        backgroundColor: '#fff',
      }}
    >
      <Typography variant="h4" align="center" gutterBottom>
        Blood Donor Registration
      </Typography>

      <TextField label="Full Name" name="fullName" value={formData.fullName} onChange={inputHandler} fullWidth margin="normal" />
      <TextField label="Age" type="number" name="age" value={formData.age} onChange={inputHandler} fullWidth margin="normal" />

      <FormControl fullWidth margin="normal">
        <FormLabel>Gender</FormLabel>
        <RadioGroup row name="gender" value={formData.gender} onChange={inputHandler}>
          <FormControlLabel value="Male" control={<Radio />} label="Male" />
          <FormControlLabel value="Female" control={<Radio />} label="Female" />
          <FormControlLabel value="Other" control={<Radio />} label="Other" />
        </RadioGroup>
      </FormControl>

      <TextField label="Email" type="email" name="email" value={formData.email} onChange={inputHandler} fullWidth margin="normal" />
      <TextField label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={inputHandler} fullWidth margin="normal" />

      <FormControl fullWidth margin="normal">
        <FormLabel>Blood Group</FormLabel>
        <Select name="bloodGroup" value={formData.bloodGroup} onChange={inputHandler}>
          <MenuItem value="">Select</MenuItem>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
            <MenuItem key={group} value={group}>
              {group}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="Address"
        multiline
        rows={3}
        name="address"
        value={formData.address}
        onChange={inputHandler}
        fullWidth
        margin="normal"
      />

      <FormControl fullWidth margin="normal">
        <FormLabel>Willing to Donate?</FormLabel>
        <RadioGroup row name="willingToDonate" value={formData.willingToDonate} onChange={inputHandler}>
          <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
          <FormControlLabel value="No" control={<Radio />} label="No" />
        </RadioGroup>
      </FormControl>

      <TextField label="Password" type="password" name="password" value={formData.password} onChange={inputHandler} fullWidth margin="normal" />
      <TextField label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={inputHandler} fullWidth margin="normal" />

      <Button variant="contained" color="primary" fullWidth sx={{ mt: 3 }} type="submit">
        Register
      </Button>
    </Box>
  );
}

export default Register;
