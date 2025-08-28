// src/pages/SignUp.jsx
import React, { useState } from "react";
import {
  Avatar,
  Box,
  Grid,
  Paper,
  TextField,
  Typography,
  Button,
  Link,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import { useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth"; // ✅ added updateProfile
import { db } from "../firebase/Firebase"; 
import { doc, setDoc } from "firebase/firestore";
import Swal from "sweetalert2";
import Sign from "./Sign.png";

const SignUp = () => {
  const navigate = useNavigate();

  // Local state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Handle Signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      const authInstance = getAuth();
      const userCredential = await createUserWithEmailAndPassword(
        authInstance,
        email,
        password
      );

      const user = userCredential.user;

      // ✅ Update Firebase Auth profile with name
      await updateProfile(user, {
        displayName: fullName,
      });

      // ✅ Save user details in Firestore "users" collection
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: fullName,
        email: email,
        createdAt: new Date(),
      });

      Swal.fire({
        icon: "success",
        title: "Account Created",
        text: "You can now login with your credentials",
      }).then(() => {
        navigate("/login");
      });
    } catch (error) {
      Swal.fire("Signup Failed", error.message, "error");
    }
  };

  return (
    <Grid
      container
      component="main"
      sx={{
        height: "100vh",
        width: "100vw",
        m: 0,
        p: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        overflow: "hidden",
      }}
    >
      {/* Left Side - Form */}
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={10}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, md: 6 },
          py: 6,
          borderRadius: "20px",
          maxWidth: 480,
          maxHeight: "95vh",
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
          <PersonAddAltIcon />
        </Avatar>

        <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
          Create Account
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={1}>
          Fill in the details to sign up
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 0, width: "100%" }}>
          <TextField
            margin="normal"
            fullWidth
            label="Full Name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              fontSize: "1rem",
              borderRadius: "12px",
            }}
          >
            Sign Up
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 0 }}>
            Already have an account?{" "}
            <Link href="/login" underline="hover">
              Sign In
            </Link>
          </Typography>
        </Box>
      </Grid>

      {/* Right Side - Illustration */}
      <Grid
        item
        md={6}
        sx={{
          height: "100%",
          display: { xs: "none", md: "block" },
          p: 0,
          m: 0,
        }}
      >
        <Box
          component="img"
          src={Sign}
          alt="Sign Up Illustration"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Grid>
    </Grid>
  );
};

export default SignUp;
