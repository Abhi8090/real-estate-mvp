import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Typography, Box, Button, Chip, Divider, Paper } from '@mui/material';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import AppointmentModal from '../components/AppointmentModal';

const PropertyDetails = () => {
  const { id } = useParams();
  const { properties, toggleFavorite, favorites } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  const property = properties.find(p => p.id.toString() === id);

  if (!property) return <Container>Property not found</Container>;

  const handleBook = () => {
    if (!user) { navigate('/login'); return; }
    setModalOpen(true);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={4}>
      
        <Grid item xs={12} md={8}>
          <img src={`https://placehold.co/800x500?text=${property.title}`} alt={property.title} style={{ width: '100%', borderRadius: '8px' }} />
          
          <Box mt={4}>
            <Typography variant="h5" gutterBottom>Property Video Tour</Typography>
            <Paper sx={{ height: 200, bgcolor: '#000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              [Mock Video Player]
            </Paper>
          </Box>
        </Grid>

       
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h4" fontWeight="bold">${property.price.toLocaleString()}</Typography>
            <Typography variant="h6" sx={{ mt: 1 }}>{property.title}</Typography>
            <Typography color="text.secondary">{property.location}, {property.city}</Typography>
            
            <Box mt={2} display="flex" gap={1}>
              <Chip label={property.config} color="primary" />
              <Chip label={`Possession: ${property.possession}`} />
              {property.isPremium && <Chip label="PREMIUM" color="warning" />}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>Amenities</Typography>
            <Box display="flex" gap={1} flexWrap="wrap">
              {property.amenities?.map(am => <Chip key={am} label={am} size="small" variant="outlined" />)}
            </Box>

            <Box mt={4} display="flex" flexDirection="column" gap={2}>
              <Button variant="contained" size="large" onClick={handleBook}>Schedule Visit / Video Call</Button>
              <Button variant="outlined" size="large" onClick={() => window.location.href='tel:1234567890'}>Call Seller</Button>
              {user && (
                 <Button color={favorites.includes(property.id) ? "error" : "primary"} onClick={() => toggleFavorite(property.id)}>
                   {favorites.includes(property.id) ? "Remove from Favorites" : "Add to Favorites"}
                 </Button>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
      <AppointmentModal open={modalOpen} handleClose={() => setModalOpen(false)} propertyId={property.id} sellerId={property.sellerId} />
    </Container>
  );
};
export default PropertyDetails;