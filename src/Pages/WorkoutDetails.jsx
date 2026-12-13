import React, { useState } from "react";

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Checkbox,
  LinearProgress,
  Grid,
  Alert,
  CircularProgress
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import { useLocation, useNavigate } from "react-router-dom";

import {
  addWorkoutAPI,
  displayWorkoutAPI
} from "../Services/apiService";

const WorkoutDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const workout = location.state?.workout;

  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const [completed, setCompleted] = useState([]);
  const [saving, setSaving] = useState(false);
  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState("");

  if (!workout) {
    return (
      <Box sx={{ bgcolor: "#F6FBF8", minHeight: "100vh", p: 4 }}>
        <Typography color="#111827" mb={2}>
          Workout details not found.
        </Typography>

        <Button
          onClick={() => navigate("/workouts")}
          sx={{ color: "#059669", fontWeight: 700 }}
        >
          Back to Workouts
        </Button>
      </Box>
    );
  }

  const exercises = workout.exercises || [];

  const progress = exercises.length
    ? (completed.length / exercises.length) * 100
    : 0;

  const handleCheck = (exercise) => {
    setCompleted((prev) =>
      prev.includes(exercise)
        ? prev.filter((item) => item !== exercise)
        : [...prev, exercise]
    );
  };

  // Add selected workout to JSON Server
  const handleAddWorkout = async () => {
    if (!user?.id) {
      setMessage("Please login first.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      // Check whether this workout is already saved
      const existing = await displayWorkoutAPI(user.id);

      const alreadyAdded = existing.data.some(
        (item) => Number(item.workoutTemplateId) === Number(workout.id)
      );

      if (alreadyAdded) {
        setAdded(true);
        setMessage("This workout is already added to your records.");
        return;
      }

      // Save workout
      await addWorkoutAPI({
        userId: user.id,
        workoutTemplateId: workout.id,
        name: workout.name,
        category: workout.category,
        duration: Number(workout.duration),
        caloriesBurned: Number(workout.calories),
        date: new Date().toISOString().slice(0, 10)
      });

      setAdded(true);
      setMessage("Workout added successfully!");
    } catch (error) {
      console.log("Add workout error:", error);
      setMessage("Unable to add workout. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#F6FBF8", color: "#111827", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">

        {/* Back button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/workouts")}
          sx={{ color: "#059669", fontWeight: 700, mb: 3 }}
        >
          Back to Workouts
        </Button>

        {/* Heading */}

        <Typography variant="h4" fontWeight={800} color="#111827" mb={1}>
          {workout.name}
        </Typography>

        <Typography color="#4B5563" mb={3}>
          Follow the video and complete your workout.
        </Typography>

        {/* Video Player */}
        <Card
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid #E2EFE7",
            borderRadius: 3,
            boxShadow: "none",
            overflow: "hidden"
          }}
        >
          <Box sx={{ position: "relative", width: "100%", pt: "56.25%" }}>
            <Box
              component="iframe"
              src={workout.video}
              title={workout.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0
              }}
            />
          </Box>
        </Card>

        {/* Workout Information */}
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {[
            ["Category", workout.category],
            ["Duration", `${workout.duration} min`],
            ["Calories", `${workout.calories} kcal`]
          ].map(([label, value]) => (
            <Grid item xs={12} sm={4} key={label}>
              <Card
                sx={{
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2EFE7",
                  textAlign: "center",
                  borderRadius: 2,
                  boxShadow: "none"
                }}
              >
                <CardContent>
                  <Typography color="#6B7280" variant="body2">
                    {label}
                  </Typography>

                  <Typography color="#059669" fontWeight={800} mt={1}>
                    {value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Add Workout Section */}
        <Card
          sx={{
            mt: 3,
            bgcolor: "#FFFFFF",
            border: "1px solid #E2EFE7",
            borderRadius: 3,
            boxShadow: "none"
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" color="#111827" fontWeight={700}>
              Add This Workout
            </Typography>

            <Typography color="#4B5563" sx={{ my: 2 }}>
              Save this workout to your personal workout records.
            </Typography>

            {message && (
              <Alert
                severity={message.includes("successfully") ? "success" : "info"}
                sx={{ mb: 2 }}
              >
                {message}
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              startIcon={
                saving
                  ? <CircularProgress size={18} color="inherit" />
                  : <AddIcon />
              }
              disabled={saving || added}
              onClick={handleAddWorkout}
              sx={{
                py: 1.5,
                bgcolor: "#10B981",
                color: "#FFFFFF",
                fontWeight: 800,
                boxShadow: "none",
                "&:hover": { bgcolor: "#059669", boxShadow: "none" },
                "&.Mui-disabled": {
                  bgcolor: "#A7F3D0",
                  color: "#065F46"
                }
              }}
            >
              {saving
                ? "Adding..."
                : added
                ? "Added to My Workouts"
                : "Add Workout"}
            </Button>

            <Button
              fullWidth
              sx={{ mt: 1, color: "#059669", fontWeight: 700 }}
              onClick={() =>
                navigate("/workouts", {
                  state: { refresh: true }
                })
              }
            >
              View My Workout Records
            </Button>
          </CardContent>
        </Card>

       

      </Container>
    </Box>
  );
};

export default WorkoutDetails;