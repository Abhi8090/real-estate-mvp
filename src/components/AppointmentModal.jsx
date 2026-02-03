import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button, DialogActions, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const AppointmentModal = ({ open, handleClose, propertyId, sellerId }) => {
  const { scheduleAppointment } = useData();
  const { user } = useAuth();
  const [type, setType] = useState('video');
  const [date, setDate] = useState('');

  const handleSubmit = () => {
    scheduleAppointment({
      propertyId,
      buyerId: user.id,
      sellerId,
      type,
      date,
      buyerName: user.name
    });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Schedule Visit</DialogTitle>
      <DialogContent sx={{ minWidth: 300, mt: 1 }}>
        <FormControl fullWidth margin="dense">
          <InputLabel>Type</InputLabel>
          <Select value={type} label="Type" onChange={(e) => setType(e.target.value)}>
            <MenuItem value="video">Video Call</MenuItem>
            <MenuItem value="site">Site Visit</MenuItem>
          </Select>
        </FormControl>
        <TextField
          margin="dense"
          type="datetime-local"
          fullWidth
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Schedule</Button>
      </DialogActions>
    </Dialog>
  );
};
export default AppointmentModal;