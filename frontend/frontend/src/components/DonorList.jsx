import React, { useEffect, useState } from 'react';
import {
  Box, Typography, TextField, Button, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, FormControl, InputLabel
} from '@mui/material';
import axios from 'axios';

const FindDonor = () => {
  const [donors, setDonors] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');

  const fetchDonors = async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await axios.get(`http://localhost:3005/donors?${query}`);
      setDonors(res.data);
    } catch (err) {
      console.error("Error fetching donors:", err);
    }
  };

  useEffect(() => {
    fetchDonors(); // Load all donors on page load
  }, []);

  const handleSearch = () => {
    if (!filterType || !filterValue) return;
    fetchDonors({ [filterType]: filterValue });
  };

  const handleReset = () => {
    setFilterType('');
    setFilterValue('');
    fetchDonors();
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Find a Donor
      </Typography>

      {/* Filter Selection */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', mb: 3 }}>
        <FormControl sx={{ minWidth: 160 }}>
          <InputLabel>Search By</InputLabel>
          <Select
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setFilterValue('');
            }}
            label="Search By"
          >
            <MenuItem value="district">District</MenuItem>
            <MenuItem value="bloodGroup">Blood Group</MenuItem>
            <MenuItem value="willingToDonate">Willingness</MenuItem>
          </Select>
        </FormControl>

        {/* Dynamic Filter Input */}
        {filterType === 'district' && (
          <TextField
            label="Enter District"
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
          />
        )}

        {filterType === 'bloodGroup' && (
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Blood Group</InputLabel>
            <Select
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              label="Blood Group"
            >
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <MenuItem key={bg} value={bg}>{bg}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {filterType === 'willingToDonate' && (
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Willing</InputLabel>
            <Select
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              label="Willing"
            >
              <MenuItem value="Yes">Yes</MenuItem>
              <MenuItem value="No">No</MenuItem>
            </Select>
          </FormControl>
        )}

        <Button variant="contained" color="primary" onClick={handleSearch}>
          Search
        </Button>
        <Button variant="outlined" color="secondary" onClick={handleReset}>
          Reset
        </Button>
      </Box>

      {/* Table Display */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f44336' }}>
              <TableCell sx={{ color: 'white' }}>Name</TableCell>
              <TableCell sx={{ color: 'white' }}>Age</TableCell>
              <TableCell sx={{ color: 'white' }}>Gender</TableCell>
              <TableCell sx={{ color: 'white' }}>Email</TableCell>
              <TableCell sx={{ color: 'white' }}>Phone</TableCell>
              <TableCell sx={{ color: 'white' }}>Blood Group</TableCell>
              <TableCell sx={{ color: 'white' }}>District</TableCell>
              <TableCell sx={{ color: 'white' }}>Willing</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {donors.length > 0 ? (
              donors.map((donor, i) => (
                <TableRow key={i}>
                  <TableCell>{donor.fullName}</TableCell>
                  <TableCell>{donor.age}</TableCell>
                  <TableCell>{donor.gender}</TableCell>
                  <TableCell>{donor.email}</TableCell>
                  <TableCell>{donor.phone}</TableCell>
                  <TableCell>{donor.bloodGroup}</TableCell>
                  <TableCell>{donor.address}</TableCell>
                  <TableCell>{donor.willingToDonate}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">No donors found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default FindDonor;
