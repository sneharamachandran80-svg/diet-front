import React, { useState } from "react";
import {
  Box, Paper, Typography, TextField, Button, Alert
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { registerAPI } from "../Services/apiService";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await registerAPI({ name, email, password });

      if (response.status === 201 || response.status === 200) {
        alert("Registration successful. Please login.");
        navigate("/login");
      }
    } catch {
      setError("Registration failed. Please try again.");
    }
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      color: "#111827",
      bgcolor: "#FFFFFF",
      "& fieldset": { borderColor: "#D1D5DB" },
      "&:hover fieldset": { borderColor: "#10B981" },
      "&.Mui-focused fieldset": { borderColor: "#10B981" },
    },
    "& .MuiInputLabel-root": { color: "#4B5563" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#059669" },
  };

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
          p: 4,
          width: "100%",
          maxWidth: 420,
          bgcolor: "#FFFFFF",
          color: "#111827",
          border: "1px solid #E2EFE7",
          borderRadius: 3,
          boxShadow: "0 12px 32px rgba(16, 185, 129, 0.06)",
        }}
      >
        <Typography variant="h4" fontWeight="bold" color="#111827" mb={3}>
          Create <Box component="span" sx={{ color: "#10B981" }}>Account</Box>
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleRegister}>
          <TextField fullWidth label="Full Name" required margin="normal"
            value={name} onChange={(e) => setName(e.target.value)} sx={inputSx} />
          <TextField fullWidth label="Email" type="email" required margin="normal"
            value={email} onChange={(e) => setEmail(e.target.value)} sx={inputSx} />
          <TextField fullWidth label="Password" type="password" required margin="normal"
            value={password} onChange={(e) => setPassword(e.target.value)} sx={inputSx} />

          <Button type="submit" fullWidth variant="contained"
            sx={{
              mt: 3,
              py: 1.25,
              bgcolor: "#10B981",
              color: "#FFFFFF",
              fontWeight: "bold",
              boxShadow: "none",
              "&:hover": { bgcolor: "#059669", boxShadow: "none" },
            }}>
            Register
          </Button>
        </Box>

        <Typography mt={2} color="#4B5563">
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#059669", fontWeight: 600, textDecoration: "none" }}
          >
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;