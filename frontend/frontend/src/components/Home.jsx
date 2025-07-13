import { Box, Button, Stack, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundImage: `url("https://media.istockphoto.com/id/682595798/photo/im-here-to-help.jpg?s=612x612&w=0&k=20&c=IMhO5XLb8FUU5pnA4ztt4FiA7tmko4KgCdLJNlPvROw=")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
      }}
    >
      <Box sx={{ backgroundColor: 'rgba(121, 50, 50, 0.5)', p: 4, borderRadius: 2 }}>
        <Typography variant="h3" fontWeight="bold">
          Give Blood, Give Life
        </Typography>
        <Typography variant="h6" gutterBottom>
          “Be the reason for someone’s heartbeat.”
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
          <Button
            variant="contained"
            color="error"
            onClick={() => navigate('/register')}
          >
            Register as Donor
          </Button>
          <Button
            variant="outlined"
            color="inherit"
            onClick={() => navigate('/donors')}
          >
            Find a Donor
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default Home;
