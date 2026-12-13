import React, { useEffect, useState } from "react";
import {
  Box, Typography, Button, Card, CardContent,
  Grid, IconButton, LinearProgress
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  addWaterAPI, displayWaterAPI, deleteWaterAPI
} from "../Services/apiService";

const Water = () => {
  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");
  const today = new Date().toISOString().slice(0, 10);
  const [records, setRecords] = useState([]);

  const getWater = async () => {
    try {
      const res = await displayWaterAPI(user.id);
      setRecords(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getWater();
  }, []);

  const todayRecords = records.filter((item) => item.date === today);
  const totalWater = todayRecords.reduce((sum, item) => sum + Number(item.amount), 0);
  const progress = Math.min((totalWater / 2000) * 100, 100);

  const addGlass = async () => {
    try {
      await addWaterAPI({
        userId: user.id,
        amount: 250,
        date: today,
        time: new Date().toLocaleTimeString()
      });
      getWater();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    await deleteWaterAPI(id);
    getWater();
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        color: "#111827",
        bgcolor: "#F6FBF8",
        minHeight: "100vh",
      }}
    >
      <Typography variant="h4" color="#059669" fontWeight="bold" mb={3}>
        Water Tracker
      </Typography>

      <Card
        sx={{
          bgcolor: "#FFFFFF",
          color: "#111827",
          border: "1px solid #E2EFE7",
          borderRadius: 2,
          boxShadow: "none",
          mb: 3,
        }}
      >
        <CardContent>
          <Typography variant="h5" fontWeight="bold" color="#3B82F6">
            {totalWater} / 2000 ml
          </Typography>
          <Typography color="#4B5563" mb={2}>Daily water intake goal</Typography>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 12,
              borderRadius: 5,
              bgcolor: "#DBEAFE",
              "& .MuiLinearProgress-bar": { bgcolor: "#3B82F6", borderRadius: 5 }
            }}
          />
          <Button
            onClick={addGlass}
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "#10B981",
              color: "#FFFFFF",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": { bgcolor: "#059669", boxShadow: "none" }
            }}
          >
            + Add 250 ml Glass
          </Button>
        </CardContent>
      </Card>

      <Typography variant="h6" fontWeight="bold" color="#111827" mb={2}>
        Today's Water Records
      </Typography>
      <Grid container spacing={2}>
        {todayRecords.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.id}>
            <Card
              sx={{
                bgcolor: "#FFFFFF",
                color: "#111827",
                border: "1px solid #E2EFE7",
                borderRadius: 2,
                boxShadow: "none",
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography fontWeight="bold" color="#111827">
                    {item.amount} ml
                  </Typography>
                  <IconButton color="error" onClick={() => handleDelete(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
                <Typography color="#6B7280" variant="body2">
                  {item.time}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Water;