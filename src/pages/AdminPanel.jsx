import React from 'react';
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Button, Paper } from '@mui/material';
import { useData } from '../context/DataContext';

const AdminPanel = () => {
  const { properties, updatePropertyStatus } = useData();

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Panel</Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {properties.map(prop => (
              <TableRow key={prop.id}>
                <TableCell>{prop.title}</TableCell>
                <TableCell>{prop.sellerId}</TableCell>
                <TableCell style={{ color: prop.status === 'pending' ? 'orange' : 'green' }}>
                  {prop.status.toUpperCase()}
                </TableCell>
                <TableCell>
                  {prop.status === 'pending' && (
                    <>
                      <Button color="success" size="small" onClick={() => updatePropertyStatus(prop.id, 'approved')}>Approve</Button>
                      <Button color="error" size="small" onClick={() => updatePropertyStatus(prop.id, 'rejected')}>Reject</Button>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};
export default AdminPanel;