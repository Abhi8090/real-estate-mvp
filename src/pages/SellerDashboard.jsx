import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, FormControlLabel, Checkbox, Button, Grid, Box } from '@mui/material';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const SellerDashboard = () => {
  const { addProperty, appointments } = useData();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '', price: '', city: '', location: '', config: '2BHK', isPremium: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProperty({ ...formData, sellerId: user.id });
    setFormData({ title: '', price: '', city: '', location: '', config: '2BHK', isPremium: false });
  };

  const myAppointments = appointments.filter(a => a.sellerId === user.id);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Seller Dashboard</Typography>
      
      <Grid container spacing={4}>
       
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>List New Property</Typography>
            <form onSubmit={handleSubmit}>
              <TextField fullWidth label="Property Title" margin="normal" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              <TextField fullWidth label="Price" type="number" margin="normal" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
              <TextField fullWidth label="City" margin="normal" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} required />
              <TextField fullWidth label="Location" margin="normal" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
              
              <FormControlLabel 
                control={<Checkbox checked={formData.isPremium} onChange={e => setFormData({...formData, isPremium: e.target.checked})} />} 
                label="Premium Listing ($50 Fee)" 
              />
              
              <Box mt={2}>
                <Button type="submit" variant="contained" fullWidth>Pay & Publish</Button>
              </Box>
            </form>
          </Paper>
        </Grid>

       
        <Grid item xs={12} md={6}>
           <Paper sx={{ p: 3 }}>
             <Typography variant="h6">Inquiries & Appointments</Typography>
             {myAppointments.length === 0 ? <Typography sx={{mt:2}}>No inquiries yet.</Typography> : (
               <ul>
                 {myAppointments.map(appt => (
                   <li key={appt.id}>
                     {appt.buyerName} wants a <b>{appt.type}</b> on {appt.date}
                   </li>
                 ))}
               </ul>
             )}
           </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
export default SellerDashboard;