import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Divider,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";

const BranchReviewSystem = () => {
  const [branches, setBranches] = useState([]);
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newReview, setNewReview] = useState({ user: "", review: "" });

  // Fetch all branches
  useEffect(() => {
    axios
      .get("http://localhost:3000/branches")
      .then((res) => setBranches(res.data))
      .catch((err) => console.error("Error fetching branches:", err));
  }, []);

  // Fetch selected branch when dropdown changes
  useEffect(() => {
    if (selectedBranchId) {
      setLoading(true);
      axios
        .get(`http://localhost:3000/branches/${selectedBranchId}`)
        .then((res) => setSelectedBranch(res.data))
        .catch((err) => {
          console.error("Branch fetch error:", err);
          setSelectedBranch(null);
        })
        .finally(() => setLoading(false));
    } else {
      setSelectedBranch(null);
    }
  }, [selectedBranchId]);

  const handleAddReview = async () => {
    if (!newReview.user || !newReview.review) {
      return Swal.fire("Error", "Please fill in both fields", "error");
    }

    const updatedReviews = [
      ...(selectedBranch?.reviews || []),
      {
        id: Date.now(),
        user: newReview.user,
        review: newReview.review,
      },
    ];

    try {
      await axios.patch(`http://localhost:3000/branches/${selectedBranchId}`, {
        reviews: updatedReviews,
      });
      setSelectedBranch((prev) => ({ ...prev, reviews: updatedReviews }));
      setNewReview({ user: "", review: "" });
      Swal.fire("Success", "Review submitted!", "success");
    } catch (err) {
      Swal.fire("Error", "Failed to submit review", "error");
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        ⭐ Branch Reviews
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Select a Branch</InputLabel>
        <Select
          value={selectedBranchId}
          onChange={(e) => setSelectedBranchId(e.target.value)}
          label="Select a Branch"
        >
          {branches.map((branch) => (
            <MenuItem key={branch.id} value={branch.id}>
              {branch.name} ({branch.location})
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={3}>
          <CircularProgress />
        </Box>
      ) : selectedBranch ? (
        <>
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Reviews for {selectedBranch.name}
            </Typography>
            {selectedBranch.reviews && selectedBranch.reviews.length > 0 ? (
              selectedBranch.reviews.map((r) => (
                <Box key={r.id} mb={2}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {r.user}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {r.review}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                </Box>
              ))
            ) : (
              <Typography>No reviews yet for this branch.</Typography>
            )}
          </Paper>

          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              ✍️ Add a Review
            </Typography>
            <TextField
              label="Your Name"
              name="user"
              fullWidth
              margin="dense"
              value={newReview.user}
              onChange={(e) =>
                setNewReview((prev) => ({ ...prev, user: e.target.value }))
              }
            />
            <TextField
              label="Your Review"
              name="review"
              fullWidth
              multiline
              rows={3}
              margin="dense"
              value={newReview.review}
              onChange={(e) =>
                setNewReview((prev) => ({ ...prev, review: e.target.value }))
              }
            />
            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={handleAddReview}
            >
              Submit Review
            </Button>
          </Paper>
        </>
      ) : selectedBranchId ? (
        <Typography color="error">Branch not found.</Typography>
      ) : null}
    </Box>
  );
};

export default BranchReviewSystem;
