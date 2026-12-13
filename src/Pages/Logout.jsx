import React, { useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import { useNavigate } from "react-router-dom";

const Logout = ({ autoRedirect = false }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("loggedUser");

    if (autoRedirect) {
      const timer = setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [autoRedirect, navigate]);

  return (
    <Box
      sx={{
        minHeight: "75vh",
        display: "grid",
        placeItems: "center",
        p: 2,
        bgcolor: "#F6FBF8",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3.5, sm: 4.5 },
          width: "100%",
          maxWidth: 440,
          textAlign: "center",
          bgcolor: "#FFFFFF",
          color: "#111827",
          border: "1px solid #E2EFE7",
          borderRadius: 3,
          boxShadow: "0 12px 32px rgba(16, 185, 129, 0.06)",
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            mx: "auto",
            mb: 2,
            borderRadius: "50%",
            bgcolor: "#ECFDF5",
            border: "1px solid #A7F3D0",
            color: "#059669",
            display: "grid",
            placeItems: "center",
          }}
        >
          <LogoutRoundedIcon fontSize="medium" />
        </Box>

        <Typography variant="h5" fontWeight={800} color="#111827" mb={1}>
          You've Been <Box component="span" sx={{ color: "#10B981" }}>Logged Out</Box>
        </Typography>

        <Typography color="#4B5563" mb={3} sx={{ lineHeight: 1.7 }}>
          Your NutriFlow session has ended safely. Sign back in anytime to continue tracking your meals, workouts, and hydration.
        </Typography>

        {autoRedirect && (
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            alignItems="center"
            sx={{ mb: 3, color: "#059669" }}
          >
            <CircularProgress size={16} sx={{ color: "#10B981" }} />
            <Typography variant="body2" fontWeight={600}>
              Redirecting to login...
            </Typography>
          </Stack>
        )}

        <Stack spacing={1.5}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<LoginRoundedIcon />}
            onClick={() => navigate("/login")}
            sx={{
              py: 1.25,
              bgcolor: "#10B981",
              color: "#FFFFFF",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": { bgcolor: "#059669", boxShadow: "none" },
            }}
          >
            Back to Login
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<HomeRoundedIcon />}
            onClick={() => navigate("/")}
            sx={{
              py: 1.15,
              color: "#111827",
              borderColor: "#D1D5DB",
              fontWeight: 600,
              "&:hover": {
                borderColor: "#10B981",
                bgcolor: "#F6FBF8",
              },
            }}
          >
            Go to Home
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Logout;