import React from 'react';
import { Container, Typography, Grid } from '@mui/material';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';

const BuyerDashboard = () => {
  const { properties, favorites } = useData();
  const favProps = properties.filter(p => favorites.includes(p.id));

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>My Favorites</Typography>
      <Grid container spacing={3}>
        {favProps.map(p => (
           <Grid item key={p.id} xs={12} sm={6} md={4}><PropertyCard property={p} /></Grid>
        ))}
      </Grid>
    </Container>
  );
};
export default BuyerDashboard;