import React, { useEffect, useState } from 'react';
import {
  Container, Paper, Typography, Table, TableHead, TableRow,
  TableCell, TableBody, IconButton, Button, Dialog, DialogTitle,
  DialogContent, TextField, DialogActions, Box
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBranches, updateBranchInventory } from '../../redux/Slices/InventorySlice';

const InventoryManagementScreen = () => {
  const dispatch = useDispatch();
  const { list: branches, loading, error } = useSelector((state) => state.branches);

  const [open, setOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [inventoryForm, setInventoryForm] = useState({});

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  const handleEditClick = (branch) => {
    setSelectedBranch(branch);
    setInventoryForm(branch.inventory);
    setOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInventoryForm((prev) => ({
      ...prev,
      [name]: parseInt(value, 10) || 0,
    }));
  };

  const handleSave = () => {
    if (!selectedBranch) return;

    dispatch(updateBranchInventory({
      branchId: selectedBranch.id,
      newInventory: inventoryForm,
    }));

    setOpen(false);

    // Refresh branches to reflect updated inventory
    dispatch(fetchBranches());
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>📦 Inventory Management</Typography>

      {loading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">{error}</Typography>}

      {branches.map((branch) => (
        <Paper key={branch.id} sx={{ p: 3, mb: 3 }}>
          {/* Branch Name with Edit Button on the Right */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">{branch.name}</Typography>
            <IconButton onClick={() => handleEditClick(branch)}>
              <EditIcon />
            </IconButton>
          </Box>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Stock</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(branch.inventory).map(([item, qty]) => (
                <TableRow key={item}>
                  <TableCell>{item}</TableCell>
                  <TableCell>{qty}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      ))}

      {/* Edit Inventory Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Edit Inventory – {selectedBranch?.name}</DialogTitle>
        <DialogContent>
          {Object.entries(inventoryForm).map(([key, value]) => (
            <TextField
              key={key}
              name={key}
              label={key}
              type="number"
              value={value}
              onChange={handleInputChange}
              margin="dense"
              fullWidth
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default InventoryManagementScreen;
