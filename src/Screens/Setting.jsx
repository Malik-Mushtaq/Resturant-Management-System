import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function Settings() {
  const options = [
    { title: "Profile", description: "Manage your profile details" },
    { title: "Security", description: "Update password & 2FA" },
    { title: "Notifications", description: "Control alerts & emails" },
    { title: "Preferences", description: "Theme, language & layout" },
  ];

  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      {options.map((opt, idx) => (
        <Grid item xs={12} sm={6} md={4} key={idx}>
          <Card
            sx={{
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: 6,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {opt.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {opt.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
