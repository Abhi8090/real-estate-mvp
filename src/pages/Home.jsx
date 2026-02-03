import React, { useState } from 'react';
import { Container, Grid, TextField, MenuItem, Select, FormControl, InputLabel, Box, ToggleButton, ToggleButtonGroup, Paper, Typography } from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import MapIcon from '@mui/icons-material/Map';
import { useData } from '../context/DataContext';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const { properties } = useData();
  const [view, setView] = useState('list');
  const [filters, setFilters] = useState({ city: '', config: '', maxPrice: '' });


  const filteredProperties = properties.filter(p => {
    return (
      p.status === 'approved' &&
      (filters.city === '' || p.city.toLowerCase().includes(filters.city.toLowerCase())) &&
      (filters.config === '' || p.config === filters.config) &&
      (filters.maxPrice === '' || p.price <= parseInt(filters.maxPrice))
    );
  });

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
    
      <Paper sx={{ p: 3, mb: 4, bgcolor: '#f5f5f5' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Search City / Locality" variant="outlined" 
              onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
          </Grid>
          <Grid item xs={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Configuration</InputLabel>
              <Select value={filters.config} label="Configuration" onChange={(e) => setFilters({ ...filters, config: e.target.value })}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="1BHK">1BHK</MenuItem>
                <MenuItem value="2BHK">2BHK</MenuItem>
                <MenuItem value="3BHK">3BHK</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} md={3}>
             <TextField fullWidth label="Max Budget" type="number" 
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
          </Grid>
          <Grid item xs={12} md={2}>
            <ToggleButtonGroup value={view} exclusive onChange={(e, newView) => setView(newView || view)} fullWidth>
              <ToggleButton value="list"><ViewListIcon /></ToggleButton>
              <ToggleButton value="map"><MapIcon /></ToggleButton>
            </ToggleButtonGroup>
          </Grid>
        </Grid>
      </Paper>

     
      {view === 'list' ? (
        <Grid container spacing={3}>
          {filteredProperties.map(prop => (
            <Grid item key={prop.id} xs={12} sm={6} md={4}>
              <PropertyCard property={prop} />
            </Grid>
          ))}
          {filteredProperties.length === 0 && <Typography variant="h6" sx={{p:4}}>No properties found.</Typography>}
        </Grid>
      ) : (
        <Paper sx={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#e0e0e0' }}>
          <Typography variant="h5" color="text.secondary">Google Maps Placeholder</Typography>
        </Paper>
      )}
    </Container>
  );
};
export default Home;