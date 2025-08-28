import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../../redux/Slices/CartSlice";
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  Divider,
  Collapse,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
} from "@mui/material";
import Swal from "sweetalert2";
import axios from "axios";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [userInfo, setUserInfo] = useState({
    name: "",
    address: "",
    contact: "",
    branchId: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [branches, setBranches] = useState([]);
  const [loadingBranches, setLoadingBranches] = useState(true);

  // Fetch branches from JSON server
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get("http://localhost:3000/branches");
        setBranches(res.data);
      } catch (error) {
        console.error("Failed to fetch branches:", error);
      } finally {
        setLoadingBranches(false);
      }
    };
    fetchBranches();
  }, []);

  const handleChange = (e) => {
    setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const total = items.reduce((acc, item) => {
    const price = item.finalPrice ? Number(item.finalPrice) : item.price;
    return acc + price * item.quantity;
  }, 0);

  const handlePlaceOrder = async () => {
    const { name, address, contact, branchId } = userInfo;

    if (!name || !address || !contact || !branchId) {
      return Swal.fire("Error", "Please fill in all fields and select a branch", "error");
    }

    if (items.length === 0) {
      return Swal.fire("Cart Empty", "Add products to cart first", "info");
    }

    const branch = branches.find((b) => b.id === parseInt(branchId));

    const order = {
      userName: name,
      address,
      contact,
      branchId: branch.id,
      branchName: branch.name,
      products: items.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.finalPrice ? Number(item.finalPrice) : item.price,
      })),
      total,
      placedAt: new Date().toISOString(),
    };

    try {
      await axios.post("http://localhost:3000/orders", order);
      dispatch(clearCart());
      setUserInfo({ name: "", address: "", contact: "", branchId: "" });
      setShowForm(false);
      Swal.fire("Success", "Order placed successfully!", "success");
    } catch (error) {
      Swal.fire("Error", "Failed to place order", "error");
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        🛒 Your Cart
      </Typography>

      {items.length === 0 ? (
        <Typography>No items in cart.</Typography>
      ) : (
        <Paper elevation={4} sx={{ p: 3 }}>
          {items.map((item) => {
            const price = item.finalPrice ? Number(item.finalPrice) : item.price;
            return (
              <Box
                key={item.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                my={1}
              >
                <Typography>
                  {item.name} × {item.quantity}
                </Typography>
                <Typography>Rs. {price * item.quantity}</Typography>
                <Button
                  size="small"
                  color="error"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </Button>
              </Box>
            );
          })}

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Total: Rs. {total}</Typography>

          {!showForm && (
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={() => setShowForm(true)}
              fullWidth
            >
              Proceed to Checkout
            </Button>
          )}

          <Collapse in={showForm}>
            <Box mt={3}>
              <Typography variant="h6" gutterBottom>
                🧾 Delivery Details
              </Typography>

              <TextField
                label="Name"
                name="name"
                value={userInfo.name}
                onChange={handleChange}
                fullWidth
                margin="dense"
              />
              <TextField
                label="Address"
                name="address"
                value={userInfo.address}
                onChange={handleChange}
                fullWidth
                margin="dense"
              />
              <TextField
                label="Contact Number"
                name="contact"
                value={userInfo.contact}
                onChange={handleChange}
                fullWidth
                margin="dense"
              />

              <FormControl fullWidth margin="dense">
                <InputLabel>Select Branch</InputLabel>
                {loadingBranches ? (
                  <Box display="flex" justifyContent="center" py={1}>
                    <CircularProgress size={24} />
                  </Box>
                ) : (
                  <Select
                    name="branchId"
                    value={userInfo.branchId}
                    onChange={handleChange}
                    label="Select Branch"
                  >
                    {branches.map((branch) => (
                      <MenuItem key={branch.id} value={branch.id}>
                        {branch.name} — {branch.location}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              </FormControl>

              <Box display="flex" justifyContent="space-between" mt={2}>
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </Button>
              </Box>
            </Box>
          </Collapse>
        </Paper>
      )}
    </Box>
  );
};

export default Cart;
