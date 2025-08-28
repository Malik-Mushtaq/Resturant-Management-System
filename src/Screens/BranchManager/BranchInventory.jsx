import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";
import axios from "axios";

export default function BranchInventory() {
  const [branch, setBranch] = useState(null); // single branch
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Fetch branch based on uid stored in localStorage
  useEffect(() => {
    const uid = localStorage.getItem("uid"); // assuming UID is stored here
    if (!uid) {
      setSnackbar({
        open: true,
        message: "User not found in local storage",
        severity: "error",
      });
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:3000/branches") // fetch all branches
      .then((res) => {
        const userBranch = res.data.find((b) => b.uid === uid);
        if (userBranch) {
          setBranch(userBranch);
        } else {
          setSnackbar({
            open: true,
            message: "No branch found for this user",
            severity: "warning",
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching branches:", err);
        setSnackbar({
          open: true,
          message: "Failed to load branch",
          severity: "error",
        });
        setLoading(false);
      });
  }, []);

  // Handle inventory change
  const handleInventoryChange = (item, value) => {
    setBranch((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        [item]: value === "" ? "" : parseInt(value, 10),
      },
    }));
  };

  // Save updated inventory
  const handleSave = async () => {
    if (!branch) return;

    try {
      await axios.put(`http://localhost:3000/branches/${branch.id}`, branch);
      setSnackbar({
        open: true,
        message: "Inventory updated successfully!",
        severity: "success",
      });
    } catch (err) {
      console.error("Error updating inventory:", err);
      setSnackbar({
        open: true,
        message: "Failed to update inventory",
        severity: "error",
      });
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  if (!branch) return <Typography>No branch assigned to this user.</Typography>;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        📦 {branch.name} Inventory Management
      </Typography>

      <Card sx={{ mb: 4, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom color="primary">
            {branch.name} — {branch.location}
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {branch.inventory ? (
            <>
              <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                      <TableCell sx={{ fontWeight: "bold" }}>Item</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Quantity</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {Object.keys(branch.inventory).map((item) => (
                      <TableRow key={item}>
                        <TableCell>{item}</TableCell>
                        <TableCell>
                          <TextField
                            type="number"
                            value={branch.inventory[item]}
                            onChange={(e) =>
                              handleInventoryChange(item, e.target.value)
                            }
                            size="small"
                            variant="outlined"
                            sx={{ width: 100 }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 2, borderRadius: 2 }}
                onClick={handleSave}
              >
                💾 Save Changes
              </Button>
            </>
          ) : (
            <Typography color="text.secondary">
              ⚠️ No inventory data available
            </Typography>
          )}
        </CardContent>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
