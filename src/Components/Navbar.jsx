import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", path: "/dashboard" },
    { name: "Workouts", path: "/workouts" },
    { name: "Calendar", path: "/calendar" },
    { name: "Nutrition", path: "/nutrition" },
    
    { name: "Water", path: "/water" },
    { name: "Reports", path: "/reports" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/logout");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid #E2EFE7",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "75px !important",
          px: { xs: 2, md: 5 },
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {/* LOGO */}
        <Typography
          variant="h5"
          onClick={() => navigate("/dashboard")}
          sx={{
            color: "#111827",
            fontWeight: 900,
            letterSpacing: 2,
            cursor: "pointer",
            "& span": { color: "#10B981" },
          }}
        >
          NUTRIFLOW<span>.</span>
        </Typography>

        {/* NAV LINKS */}
        <Stack
          direction="row"
          spacing={{ xs: 1, md: 3 }}
          sx={{
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.name}
              component={NavLink}
              to={item.path}
              sx={{
                color: "#374151",
                fontWeight: 600,
                textTransform: "none",
                fontSize: 15,
                borderRadius: 0,
                "&.active": {
                  color: "#059669",
                  borderBottom: "2px solid #10B981",
                },
                "&:hover": {
                  color: "#10B981",
                  bgcolor: "transparent",
                },
              }}
            >
              {item.name}
            </Button>
          ))}

          {/* LOGOUT */}
          <Button
            component={Link}
            to="/logout"
            onClick={handleLogout}
            variant="contained"
            sx={{
              bgcolor: "#10B981",
              color: "#FFFFFF",
              fontWeight: 700,
              borderRadius: 5,
              px: 2.5,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#059669",
                boxShadow: "none",
              },
            }}
          >
            Logout
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;