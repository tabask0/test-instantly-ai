import React from "react";
import { Box, AppBar, Toolbar, Typography } from "@mui/material";
import { Mail as MailIcon } from "@mui/icons-material";

const Layout = ({ children }) => {
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#ffffff",
          color: "#1d1d1f",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar>
          <MailIcon sx={{ mr: 2, color: "#007aff" }} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ fontWeight: 600 }}
          >
            Mail App - Instantly.AI
          </Typography>
        </Toolbar>
      </AppBar>

      <Box
        component="main"
        sx={{ flex: 1, display: "flex", flexDirection: "column" }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
