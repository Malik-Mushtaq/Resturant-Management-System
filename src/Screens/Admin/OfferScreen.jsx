import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  TableContainer,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Paper,
  Card,
  CardContent,
  CardActions,
  useMediaQuery,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Swal from "sweetalert2";
import axios from "axios";

const API = "http://localhost:3000/offers";

const OfferManager = () => {
  const [offers, setOffers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    discount: "",
    validUntil: "",
  });

  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get(API);
      setOffers(res.data);
    } catch (err) {
      console.error("Failed to fetch offers", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      discount: "",
      validUntil: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async () => {
    const { title, description, discount, validUntil } = formData;

    if (!title || !description || !discount || !validUntil) {
      return Swal.fire("Error", "Please fill all fields", "warning");
    }

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, {
          id: editingId,
          title,
          description,
          discount: parseInt(discount),
          validUntil,
        });
        Swal.fire("Success", "Offer updated", "success");
      } else {
        await axios.post(API, {
          id: Date.now(),
          title,
          description,
          discount: parseInt(discount),
          validUntil,
        });
        Swal.fire("Success", "Offer added", "success");
      }

      setOpen(false);
      resetForm();
      fetchOffers();
    } catch (err) {
      Swal.fire("Error", "Failed to save offer", "error");
    }
  };

  const handleEdit = (offer) => {
    setEditingId(offer.id);
    setFormData({
      title: offer.title,
      description: offer.description,
      discount: offer.discount,
      validUntil: offer.validUntil,
    });
    setOpen(true);
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Confirm Deletion",
      text: "Do you want to delete this offer?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`${API}/${id}`);
        Swal.fire("Deleted", "Offer removed", "success");
        fetchOffers();
      } catch (err) {
        Swal.fire("Error", "Failed to delete", "error");
      }
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" justifyContent="space-between" mb={3} flexWrap="wrap" gap={2}>
          <Typography variant="h5">🎁 Manage Offers</Typography>
          <Button
            variant="contained"
            onClick={() => {
              resetForm();
              setOpen(true);
            }}
          >
            ➕ Add Offer
          </Button>
        </Box>

        {isMobile ? (
          <Box display="flex" flexDirection="column" gap={2}>
            {offers.length === 0 ? (
              <Typography align="center">No offers available</Typography>
            ) : (
              offers.map((offer) => (
                <Card key={offer.id} variant="outlined" sx={{ p: 2 }}>
                  <CardContent>
                    <Typography><strong>Title:</strong> {offer.title}</Typography>
                    <Typography><strong>Description:</strong> {offer.description}</Typography>
                    <Typography><strong>Discount:</strong> {offer.discount}%</Typography>
                    <Typography><strong>Valid Until:</strong> {new Date(offer.validUntil).toLocaleDateString()}</Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="success" onClick={() => handleEdit(offer)}>
                      <EditIcon fontSize="small" />
                    </Button>
                    <Button size="small" color="error" onClick={() => handleDelete(offer.id)}>
                      <DeleteIcon fontSize="small" />
                    </Button>
                  </CardActions>
                </Card>
              ))
            )}
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Discount (%)</TableCell>
                  <TableCell>Valid Until</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {offers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center">No offers available</TableCell>
                  </TableRow>
                ) : (
                  offers.map((offer) => (
                    <TableRow key={offer.id}>
                      <TableCell>{offer.title}</TableCell>
                      <TableCell>{offer.description}</TableCell>
                      <TableCell>{offer.discount}%</TableCell>
                      <TableCell>{new Date(offer.validUntil).toLocaleDateString()}</TableCell>
                      <TableCell align="right">
                        <IconButton onClick={() => handleEdit(offer)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(offer.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Dialog for Add/Edit */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? "Edit Offer" : "Add Offer"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            name="title"
            fullWidth
            margin="dense"
            value={formData.title}
            onChange={handleChange}
          />
          <TextField
            label="Description"
            name="description"
            fullWidth
            margin="dense"
            value={formData.description}
            onChange={handleChange}
          />
          <TextField
            label="Discount %"
            name="discount"
            type="number"
            fullWidth
            margin="dense"
            value={formData.discount}
            onChange={handleChange}
          />
          <TextField
            label="Valid Until"
            name="validUntil"
            type="date"
            fullWidth
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={formData.validUntil}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editingId ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default OfferManager;
