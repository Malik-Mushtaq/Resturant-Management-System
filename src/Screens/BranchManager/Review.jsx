import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Grid,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import axios from "axios";

export default function BranchReviews() {
  const [branch, setBranch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    const fetchBranch = async () => {
      try {
        const uid = localStorage.getItem("uid"); // Get manager UID
        if (!uid) throw new Error("User UID not found in localStorage");

        const res = await axios.get("http://localhost:3000/branches");
        const branchData = res.data.find((b) => b.uid === uid || b.managerId === uid);

        if (!branchData) {
          setSnackbar({ open: true, message: "No branch found for this user", severity: "warning" });
          setBranch(null);
        } else {
          setBranch(branchData);
        }
      } catch (err) {
        console.error(err);
        setSnackbar({ open: true, message: err.message, severity: "error" });
      } finally {
        setLoading(false);
      }
    };

    fetchBranch();
  }, []);

  if (loading)
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={300}>
        <CircularProgress />
      </Box>
    );

  if (!branch) return <Typography>No branch assigned to this user</Typography>;

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        📝 Customer Reviews — {branch.name}
      </Typography>

      {branch.reviews && branch.reviews.length > 0 ? (
        <Grid container spacing={3}>
          {branch.reviews.map((review) => (
            <Grid item xs={12} sm={6} md={4} key={review.id}>
              <Card sx={{ borderRadius: 3, boxShadow: 4, height: "100%" }}>
                <CardHeader
                  avatar={<Avatar>{review.user[0].toUpperCase()}</Avatar>}
                  title={review.user}
                  subheader={`Review ID: ${review.id}`}
                />
                <CardContent>
                  <Typography variant="body1">{review.review}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography color="text.secondary">No customer reviews yet.</Typography>
      )}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
