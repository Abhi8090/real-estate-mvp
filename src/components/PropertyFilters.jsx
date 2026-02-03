import { TextField, Box } from "@mui/material";

const Filters = ({ setSearch }) => {
  return (
    <Box sx={{ p: 2 }}>
      <TextField
        fullWidth
        label="Search by City"
        variant="outlined"
        onChange={(e) => setSearch(e.target.value)}
      />
    </Box>
  );
};

export default Filters;
