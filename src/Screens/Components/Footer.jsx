import React from "react";
import { Box, Container, Grid, Typography, Link, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Footer = () => {
  return (
    <Box
      sx={{
        mt: 8,
        py: 6,
        px: 2,
        backgroundColor: "#111827",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              🍔 Foodie's Hub
            </Typography>
            <Typography variant="body2" color="grey.400">
              A modern restaurant management system bringing the best food experience to your customers. Fast, efficient, and reliable.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/home/products" color="inherit" underline="hover" display="block">Home</Link>
            <Link href="/home/products" color="inherit" underline="hover" display="block">Products</Link>
             </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Contact
            </Typography>
            <Box display="flex" alignItems="center" mb={1}>
              <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
              <Typography variant="body2">123 Main Street, City, Country</Typography>
            </Box>
            <Box display="flex" alignItems="center" mb={1}>
              <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
              <Typography variant="body2">+92 300 1234567</Typography>
            </Box>
            <Box display="flex" alignItems="center">
              <EmailIcon fontSize="small" sx={{ mr: 1 }} />
              <Typography variant="body2">support@foodieshub.com</Typography>
            </Box>
          </Grid>

          {/* Social Media */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Follow Us
            </Typography>
            <Box>
              <IconButton href="#" sx={{ color: "#fff" }}>
                <FacebookIcon />
              </IconButton>
              <IconButton href="#" sx={{ color: "#fff" }}>
                <TwitterIcon />
              </IconButton>
              <IconButton href="#" sx={{ color: "#fff" }}>
                <InstagramIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box
          mt={4}
          pt={3}
          borderTop="1px solid #444"
          display="flex"
          justifyContent="center"
        >
          <Typography variant="body2" color="grey.500">
            &copy; {new Date().getFullYear()} Foodie's Hub. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
