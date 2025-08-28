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
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/Firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const uid = user.uid;

      localStorage.setItem("uid", uid);

      // ✅ Fetch user from a specific collection by UID
      const getUserDataFromCollection = async (collectionName) => {
        const docRef = doc(db, collectionName, uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const roleMap = {
            admins: "admin",
            users: "user",
          };
          return { ...docSnap.data(), role: roleMap[collectionName] };
        }
        return null;
      };

      // ✅ Check branch collection with multiple fields
      const getBranchByAnyField = async (email, uid) => {
        const branchesSnap = await getDocs(collection(db, "branches"));
        for (let branchDoc of branchesSnap.docs) {
          const branch = branchDoc.data();

          if (
            branch.email?.toLowerCase() === email.toLowerCase() ||
            branch.managerId === uid ||
            branch.branchName?.toLowerCase() === email.toLowerCase() || // just in case branchName == email used
            branch.location?.toLowerCase() === email.toLowerCase()
          ) {
            return {
              ...branch,
              branchId: branchDoc.id,
              role: "branchManager",
            };
          }
        }
        return null;
      };

      // 🔀 Check collections in order: Admin -> Branch -> User
      let userData = await getUserDataFromCollection("admins");
      if (!userData) userData = await getBranchByAnyField(email, uid);
      if (!userData) userData = await getUserDataFromCollection("users");

      if (!userData) {
        throw new Error("User record not found in any role collection.");
      }

      // ✅ Choose correct display name
      const displayName =
        userData.name || userData.branchName || "Unknown";

      // ✅ Save user info
      localStorage.setItem("name", displayName);
      localStorage.setItem("email", userData.email || email);
      localStorage.setItem("role", userData.role);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome back, ${displayName}!`,
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        // 🔀 Redirect based on role
        let destination = "/";
        if (userData.role === "admin") {
          destination = "/admin/dashboard/branch";
        } else if (userData.role === "branchManager") {
          destination = "/branch/inventory";
        } else {
          destination = "/home/products";
        }
        navigate(destination);
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message || "An error occurred",
      });
    } finally {
      setIsLoading(false);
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
      }}
    >
      {/* Left Side - Login Form */}
      <Grid
        item
        xs={12}
        md={5}
        component={Paper}
        elevation={8}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, md: 6 },
          py: 6,
          borderRadius: "16px",
          maxWidth: 480,
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(8px)",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
          <LockOutlinedIcon />
        </Avatar>

        <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
          Welcome Back
        </Typography>

        <Box
          component="form"
          onSubmit={handleLogin}
          noValidate
          sx={{ mt: 1, width: "100%" }}
        >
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

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isLoading}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              fontSize: "1rem",
              borderRadius: "12px",
            }}
          >
            {isLoading ? "Logging in..." : "Login"}
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Don’t have an account?{" "}
            <Link component={RouterLink} to="/signup" underline="hover">
              Sign Up
            </Link>
          </Typography>
        </Box>
      </Grid>

      {/* Right Side - Illustration */}
      <Grid item md={6} sx={{ display: { xs: "none", md: "block" } }}>
        <Box
          component="img"
          src="https://app.dubbpie.com/assets/images/login-img.png"
          alt="Login Illustration"
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Grid>
    </Grid>
  );
};

export default Login;
