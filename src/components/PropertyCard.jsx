import React from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Chip, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {property.isPremium && (
        <Chip label="PREMIUM" color="warning" size="small" sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }} />
      )}
      <CardMedia
        component="img"
        height="180"
        // Using a placeholder service since Unsplash requires API keys or specific handling sometimes
        image={`https://placehold.co/600x400?text=${property.config}`}
        alt={property.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>{property.title}</Typography>
        <Typography variant="h5" color="primary.main" fontWeight="bold">
          ${property.price.toLocaleString()}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {property.config} • {property.location}, {property.city}
        </Typography>
        <Typography variant="caption" display="block" sx={{ mt: 1 }}>
          Possession: {property.possession}
        </Typography>
        
        <Box mt={2}>
          <Button variant="outlined" fullWidth onClick={() => navigate(`/property/${property.id}`)}>
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};
export default PropertyCard;