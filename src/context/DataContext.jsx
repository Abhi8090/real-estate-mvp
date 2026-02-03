import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProperties } from '../data/mockData';
import { Snackbar, Alert } from '@mui/material';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [properties, setProperties] = useState(initialProperties);
  const [appointments, setAppointments] = useState([]);
  const [favorites, setFavorites] = useState([]);
  
  
  const [toast, setToast] = useState({ open: false, msg: '', severity: 'info' });

  const showToast = (msg, severity = 'success') => {
    setToast({ open: true, msg, severity });
  };

  
  const addProperty = (newProp) => {
    setProperties([...properties, { ...newProp, id: Date.now(), status: 'pending' }]);
    showToast('Property submitted for approval!', 'info');
  };

  const updatePropertyStatus = (id, status) => {
    setProperties(properties.map(p => p.id === id ? { ...p, status } : p));
    showToast(`Property ${status}`);
  };

 
  const toggleFavorite = (propId) => {
    if (favorites.includes(propId)) {
      setFavorites(favorites.filter(id => id !== propId));
    } else {
      setFavorites([...favorites, propId]);
      showToast('Added to favorites');
    }
  };

  const scheduleAppointment = (apptData) => {
    setAppointments([...appointments, { ...apptData, id: Date.now(), status: 'pending' }]);
    showToast('Appointment Request Sent!');
  };

  return (
    <DataContext.Provider value={{
      properties, addProperty, updatePropertyStatus,
      appointments, scheduleAppointment,
      favorites, toggleFavorite,
      showToast
    }}>
      {children}
      <Snackbar open={toast.open} autoHideDuration={4000} onClose={() => setToast({ ...toast, open: false })}>
        <Alert severity={toast.severity}>{toast.msg}</Alert>
      </Snackbar>
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);