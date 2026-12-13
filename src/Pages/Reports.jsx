import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Stack,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  displayDietReportAPI,
  displayWorkoutReportAPI,
  displayWaterReportAPI,
} from "../Services/apiService";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Reports = () => {
  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");
  const today = new Date().toISOString().slice(0, 10);

  const [diets, setDiets] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [water, setWater] = useState([]);

  useEffect(() => {
    const getReports = async () => {
      if (!user?.id) return;
      try {
        const [dietRes, workoutRes, waterRes] = await Promise.all([
          displayDietReportAPI(user.id),
          displayWorkoutReportAPI(user.id),
          displayWaterReportAPI(user.id),
        ]);

        setDiets(Array.isArray(dietRes.data) ? dietRes.data : []);
        setWorkouts(Array.isArray(workoutRes.data) ? workoutRes.data : []);
        setWater(Array.isArray(waterRes.data) ? waterRes.data : []);
      } catch (error) {
        console.log(error);
      }
    };

    getReports();
  }, [user?.id]);

  const todayDiets = diets.filter((item) => String(item.date || "").slice(0, 10) === today);
  const todayWorkouts = workouts.filter((item) => String(item.date || "").slice(0, 10) === today);
  const todayWater = water
    .filter((item) => String(item.date || "").slice(0, 10) === today)
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalCalories = todayDiets.reduce(
    (sum, item) => sum + Number(item.calories || 0),
    0
  );

  const totalBurned = todayWorkouts.reduce(
    (sum, item) => sum + Number(item.caloriesBurned || 0),
    0
  );

  const totalMinutes = todayWorkouts.reduce(
    (sum, item) => sum + Number(item.duration || 0),
    0
  );

  // Build Sun -> Sat for the current week
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + index);
    const isoDate = startOfWeek.toISOString().slice(0, 10);

    const dayWorkouts = workouts.filter(
      (item) => String(item.date || "").slice(0, 10) === isoDate
    );
    const dayDiets = diets.filter(
      (item) => String(item.date || "").slice(0, 10) === isoDate
    );
    const dayWater = water
      .filter((item) => String(item.date || "").slice(0, 10) === isoDate)
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    return {
      day: WEEKDAY_LABELS[index],
      date: isoDate,
      workoutCount: dayWorkouts.length,
      calories: dayDiets.reduce((sum, item) => sum + Number(item.calories || 0), 0),
      waterMl: dayWater,
    };
  });

  const maxWorkoutCount = Math.max(...weekDays.map((d) => d.workoutCount), 1);
  const maxCalories = Math.max(...weekDays.map((d) => d.calories), 1);
  const waterGoal = 2500;

  const downloadPDF = () => {
    const pdf = new jsPDF("landscape", "mm", "a4");

    pdf.setFontSize(20);
    pdf.text("NutriFlow - Fitness Report", 14, 18);

    pdf.setFontSize(10);
    pdf.text(`User: ${user?.name || "User"}`, 14, 26);
    pdf.text(`Date: ${today}`, 14, 32);

    autoTable(pdf, {
      startY: 38,
      head: [["Daily Summary", "Value"]],
      body: [
        ["Calories Consumed", `${totalCalories} kcal`],
        ["Calories Burned", `${totalBurned} kcal`],
        ["Workout Duration", `${totalMinutes} minutes`],
        ["Water Intake", `${todayWater} ml`],
      ],
      theme: "grid",
    });

    let nextY = pdf.lastAutoTable.finalY + 8;

    autoTable(pdf, {
      startY: nextY,
      head: [["Food", "Meal Type", "Calories", "Date"]],
      body: todayDiets.length
        ? todayDiets.slice(0, 8).map((item) => [
            item.foodName,
            item.mealType,
            `${item.calories} kcal`,
            item.date,
          ])
        : [["No diet records", "-", "-", "-"]],
      theme: "grid",
    });

    nextY = pdf.lastAutoTable.finalY + 8;

    autoTable(pdf, {
      startY: nextY,
      head: [["Workout", "Category", "Duration", "Calories Burned"]],
      body: todayWorkouts.length
        ? todayWorkouts.slice(0, 8).map((item) => [
            item.name,
            item.category,
            `${item.duration} min`,
            `${item.caloriesBurned} kcal`,
          ])
        : [["No workout records", "-", "-", "-"]],
      theme: "grid",
    });

    pdf.save("NutriFlow-Fitness-Report.pdf");
  };

  const summary = [
    { title: "Calories Consumed", value: `${totalCalories} kcal`, color: "#059669" },
    { title: "Calories Burned", value: `${totalBurned} kcal`, color: "#D97706" },
    { title: "Workout Duration", value: `${totalMinutes} min`, color: "#10B981" },
    { title: "Water Intake", value: `${todayWater} ml`, color: "#2563EB" },
  ];

  const cardSx = {
    bgcolor: "#FFFFFF",
    color: "#111827",
    border: "1px solid #E2EFE7",
    borderRadius: 3,
    boxShadow: "none",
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
      {/* Header */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight="800" color="#111827">
            <Box component="span" sx={{ color: "#10B981" }}>
              Reports
            </Box>
          </Typography>
          <Typography color="#4B5563">Your health progress overview</Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={downloadPDF}
          sx={{
            ml: "auto",
            bgcolor: "#10B981",
            color: "#FFFFFF",
            fontWeight: 700,
            boxShadow: "none",
            "&:hover": { bgcolor: "#059669", boxShadow: "none" },
          }}
        >
          Download PDF
        </Button>
      </Box>

      {/* Top Summary Cards */}
      <Grid container spacing={2} mb={4}>
        {summary.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card sx={{ ...cardSx, height: "100%" }}>
              <CardContent>
                <Typography color="#4B5563" variant="body2" fontWeight={600}>
                  {item.title}
                </Typography>
                <Typography
                  variant="h5"
                  fontWeight="800"
                  sx={{ color: item.color, mt: 1 }}
                >
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 1. Weekly Workout Progress (Sun - Sat) */}
      <Card sx={{ ...cardSx, mb: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Typography variant="h6" fontWeight="800" color="#111827">
            Weekly Progress
          </Typography>
          <Typography variant="body2" color="#6B7280" mb={3}>
            Your completed workouts during the week.
          </Typography>

          <Stack spacing={2.5}>
            {weekDays.map((item) => {
              const pct = (item.workoutCount / maxWorkoutCount) * 100;
              return (
                <Box key={item.day}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={0.75}
                  >
                    <Typography variant="body2" fontWeight={600} color="#111827">
                      {item.day}
                    </Typography>
                    <Typography variant="body2" fontWeight={600} color="#111827">
                      {item.workoutCount} workouts
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: "#E5E7EB",
                      "& .MuiLinearProgress-bar": {
                        bgcolor: item.workoutCount > 0 ? "#10B981" : "#D1D5DB",
                        borderRadius: 5,
                      },
                    }}
                  />
                </Box>
              );
            })}
          </Stack>
        </CardContent>
      </Card>

      {/* 2. Weekly Water Intake (Sun - Sat) */}
      <Card sx={{ ...cardSx, mb: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Typography variant="h6" fontWeight="800" color="#111827">
            Water Intake Progress
          </Typography>
          <Typography variant="body2" color="#6B7280" mb={3}>
            Your daily water intake during the week (Goal: {waterGoal} ml/day).
          </Typography>

          <Stack spacing={2.5}>
            {weekDays.map((item) => {
              const pct = Math.min((item.waterMl / waterGoal) * 100, 100);
              return (
                <Box key={item.day}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={0.75}
                  >
                    <Typography variant="body2" fontWeight={600} color="#111827">
                      {item.day}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="#2563EB">
                      {item.waterMl} ml
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: "#DBEAFE",
                      "& .MuiLinearProgress-bar": {
                        bgcolor: "#3B82F6",
                        borderRadius: 5,
                      },
                    }}
                  />
                </Box>
              );
            })}
          </Stack>
        </CardContent>
      </Card>

      {/* 3. Weekly Calories Intake (Sun - Sat) */}
      <Card sx={{ ...cardSx, mb: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Typography variant="h6" fontWeight="800" color="#111827">
            Calories Intake Progress
          </Typography>
          <Typography variant="body2" color="#6B7280" mb={3}>
            Your daily meal calories logged during the week.
          </Typography>

          <Stack spacing={2.5}>
            {weekDays.map((item) => {
              const pct = (item.calories / maxCalories) * 100;
              return (
                <Box key={item.day}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={0.75}
                  >
                    <Typography variant="body2" fontWeight={600} color="#111827">
                      {item.day}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="#059669">
                      {item.calories} kcal
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: "#D1FAE5",
                      "& .MuiLinearProgress-bar": {
                        bgcolor: "#10B981",
                        borderRadius: 5,
                      },
                    }}
                  />
                </Box>
              );
            })}
          </Stack>
        </CardContent>
      </Card>

      {/* 4. Workout History Table */}
      <Card sx={{ ...cardSx, mb: 3 }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Typography variant="h6" fontWeight="800" color="#111827">
            Workout History
          </Typography>
          <Typography variant="body2" color="#6B7280" mb={2.5}>
            Your logged workout sessions.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#111827" }}>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Workout</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Duration</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Calories</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Date</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {workouts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ color: "#6B7280", py: 3 }}>
                      No workout records found.
                    </TableCell>
                  </TableRow>
                ) : (
                  workouts.map((item) => (
                    <TableRow key={item.id} sx={{ "&:hover": { bgcolor: "#F6FBF8" } }}>
                      <TableCell sx={{ fontWeight: 600, color: "#111827" }}>
                        {item.name}
                      </TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.category}</TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.duration} min</TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.caloriesBurned} kcal</TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.date}</TableCell>
                      <TableCell>
                        <Chip
                          label="Completed"
                          size="small"
                          sx={{
                            bgcolor: "#ECFDF5",
                            color: "#059669",
                            fontWeight: 700,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* 5. Water History Table */}
      <Card sx={cardSx}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Typography variant="h6" fontWeight="800" color="#111827">
            Water History
          </Typography>
          <Typography variant="body2" color="#6B7280" mb={2.5}>
            Your logged water intake entries.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#111827" }}>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Amount</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Date</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Time</TableCell>
                  <TableCell sx={{ color: "#FFFFFF", fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {water.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ color: "#6B7280", py: 3 }}>
                      No water records found.
                    </TableCell>
                  </TableRow>
                ) : (
                  water.map((item) => (
                    <TableRow key={item.id} sx={{ "&:hover": { bgcolor: "#F6FBF8" } }}>
                      <TableCell sx={{ fontWeight: 600, color: "#111827" }}>
                        {item.amount} ml
                      </TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.date}</TableCell>
                      <TableCell sx={{ color: "#4B5563" }}>{item.time || "-"}</TableCell>
                      <TableCell>
                        <Chip
                          label="Logged"
                          size="small"
                          sx={{
                            bgcolor: "#DBEAFE",
                            color: "#1D4ED8",
                            fontWeight: 700,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Reports;