import { Box, Typography, Container, Paper } from '@mui/material';
import React from 'react';

const About = () => {
  return (
     
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, backgroundColor: '#f5f5f5' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          About Blood Donation
        </Typography>
        <Typography variant="body1" paragraph>
          Blood donation is a voluntary procedure that can help save the lives of others. There are several types of blood donation, which help meet different medical needs.
        </Typography>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Why Should You Donate Blood?
        </Typography>
        <Typography variant="body1" paragraph>
          - Every 2 seconds, someone needs blood.  
          - One blood donation can save up to 3 lives.  
          - Blood cannot be manufactured; it can only come from donors like you.  
        </Typography>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Who Can Donate?
        </Typography>
        <Typography variant="body1" paragraph>
          Most healthy individuals aged between 18 and 65 can donate blood. Basic health and weight requirements apply.
        </Typography>
      </Paper>
    </Container>
  );
};

export default About;
