import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Chip,
  Stack,
  CircularProgress
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import { useNavigate, useLocation } from "react-router-dom";

import {
  displayWorkoutAPI,
  deleteWorkoutAPI
} from "../Services/apiService";

// 12 Workout Videos
export const workoutData = [
  {
    id: 1,
    name: "Full Body Workout",
    category: "Strength",
    duration: 20,
    calories: 180,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700",
    video: "https://www.youtube.com/embed/UBMk30rjy0o",
    exercises: ["Jumping Jacks", "Squats", "Push Ups", "Plank"]
  },
  {
    id: 2,
    name: "Morning Yoga",
    category: "Yoga",
    duration: 15,
    calories: 80,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700",
    video: "https://www.youtube.com/embed/v7AYKMP6rOE",
    exercises: ["Mountain Pose", "Downward Dog", "Cobra Pose", "Child Pose"]
  },
  {
    id: 3,
    name: "Cardio Blast",
    category: "Cardio",
    duration: 15,
    calories: 150,
    level: "Intermediate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIoa1OA4kIqpB6WuZyPxPg_EQPdkEXOip8hCQQP09wNg&s=10",
    video: "https://www.youtube.com/embed/ml6cT4AZdqI",
    exercises: ["High Knees", "Jumping Jacks", "Mountain Climbers", "Burpees"]
  },
  {
    id: 4,
    name: "Abs Workout",
    category: "Strength",
    duration: 10,
    calories: 100,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=700",
    video: "https://www.youtube.com/embed/AnYl6Nk9GOA",
    exercises: ["Crunches", "Leg Raises", "Bicycle Crunches", "Plank"]
  },
  {
    id: 5,
    name: "Dance Fitness",
    category: "Cardio",
    duration: 20,
    calories: 170,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=700",
    video: "https://www.youtube.com/embed/ZWk19OVon2k",
    exercises: ["Warm Up", "Dance Steps", "Fast Moves", "Cool Down"]
  },
  {
    id: 6,
    name: "Leg Workout",
    category: "Strength",
    duration: 20,
    calories: 160,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=700",
    video: "https://www.youtube.com/embed/2pLT-olgUJs",
    exercises: ["Squats", "Lunges", "Glute Bridge", "Calf Raises"]
  },
  {
    id: 7,
    name: "Stretching",
    category: "Flexibility",
    duration: 12,
    calories: 60,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700",
    video: "https://www.youtube.com/embed/L_xrDAtykMI",
    exercises: ["Neck Stretch", "Shoulder Stretch", "Hamstring Stretch", "Side Stretch"]
  },
  {
    id: 8,
    name: "HIIT Workout",
    category: "Cardio",
    duration: 20,
    calories: 220,
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700",
    video: "https://www.youtube.com/embed/8iPEnn-ltC8",
    exercises: ["Burpees", "High Knees", "Jump Squats", "Mountain Climbers"]
  },
  {
    id: 9,
    name: "Upper Body",
    category: "Strength",
    duration: 18,
    calories: 140,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700",
    video: "https://www.youtube.com/embed/IODxDxX7oi4",
    exercises: ["Push Ups", "Arm Circles", "Shoulder Taps", "Plank"]
  },
  {
    id: 10,
    name: "Relaxing Yoga",
    category: "Yoga",
    duration: 20,
    calories: 90,
    level: "Beginner",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_RSvgi5mCrnASy6lEtMRir6hSf5DfI66_-xSMMn9vIg&s=10",
    video: "https://www.youtube.com/embed/4pKly2JojMw",
    exercises: ["Breathing", "Cat Cow", "Child Pose", "Savasana"]
  },
  {
    id: 11,
    name: "Quick Fat Burn",
    category: "Cardio",
    duration: 12,
    calories: 130,
    level: "Intermediate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJtAb3btPPfeTEqoZd4oz3HEUphRvV-Tyu1UBWzXxWO59WVj9obO-64C51&s=10",
    video: "https://www.youtube.com/embed/cZnsLVArIt8",
    exercises: ["Jumping Jacks", "Squats", "High Knees", "Plank"]
  },
  {
    id: 12,
    name: "Glute Workout",
    category: "Strength",
    duration: 15,
    calories: 120,
    level: "Intermediate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0rJ-cMXzRY6bIo74erAlLY3Na5a5ZrW4O3gLYF9r-Sg&s=10",
    video: "https://www.youtube.com/embed/9p7-YC91Q74",
    exercises: ["Glute Bridge", "Donkey Kicks", "Fire Hydrants", "Squats"]
  }
];

const Workouts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getWorkouts = async () => {
    try {
      if (!user?.id) return;

      const res = await displayWorkoutAPI(user.id);
      setWorkouts(res.data || []);
    } catch (error) {
      console.log("Workout fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWorkouts();
  }, []);

  // Refresh records when returning from details page
  useEffect(() => {
    if (location.state?.refresh) {
      getWorkouts();
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state]);

  const handleDelete = async (id) => {
    try {
      await deleteWorkoutAPI(id);
      getWorkouts();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#FFFFFF", color: "#111827", p: { xs: 2, md: 4 } }}>
      <Typography
        variant="overline"
        sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2 }}
      >
        MOVE YOUR BODY
      </Typography>

      <Typography variant="h4" fontWeight={700} color="#111827" mb={1}>
        Explore Workouts
      </Typography>

      <Typography color="#4B5563" mb={4}>
        Choose your workout and start your fitness journey.
      </Typography>

      {/* Predefined workout cards */}
      <Grid container spacing={3}>
        {workoutData.map((workout) => (
          <Grid item xs={12} sm={6} md={4} key={workout.id}>
            <Card
              sx={{
                bgcolor: "#FFFFFF",
                color: "#111827",
                height: 390,
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid #E2EFE7",
                boxShadow: "none",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  borderColor: "#10B981",
                  boxShadow: "0 8px 25px rgba(16, 185, 129, 0.14)"
                }
              }}
            >
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="210"
                  image={workout.image}
                  alt={workout.name}
                />

                <Chip
                  label={workout.level}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    bgcolor: "#10B981",
                    color: "#FFFFFF",
                    fontWeight: 700
                  }}
                />
              </Box>

              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  {workout.name}
                </Typography>

                <Stack direction="row" spacing={1} mt={1} mb={2} flexWrap="wrap">
                  <Chip
                    label={workout.category}
                    size="small"
                    sx={{ color: "#059669", bgcolor: "#ECFDF5", fontWeight: 600 }}
                  />
                  <Chip
                    label={`${workout.duration} min`}
                    size="small"
                    sx={{ color: "#111827", bgcolor: "#F6FBF8", border: "1px solid #E2EFE7" }}
                  />
                  <Chip
                    label={`${workout.calories} kcal`}
                    size="small"
                    sx={{ color: "#111827", bgcolor: "#F6FBF8", border: "1px solid #E2EFE7" }}
                  />
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<PlayCircleFilledIcon />}
                  onClick={() =>
                    navigate("/workoutDetails", { state: { workout } })
                  }
                  sx={{
                    bgcolor: "#10B981",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#059669", boxShadow: "none" }
                  }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* My Workout Records */}
      <Box sx={{ mt: 7 }}>
        <Typography
          variant="overline"
          sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2 }}
        >
          YOUR SAVED ACTIVITIES
        </Typography>

        <Typography variant="h5" color="#111827" fontWeight={800} mb={3}>
          My Workout Records
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress sx={{ color: "#10B981" }} />
          </Box>
        ) : workouts.length === 0 ? (
          <Card
            sx={{
              bgcolor: "#F6FBF8",
              border: "1px solid #E2EFE7",
              borderRadius: 3,
              boxShadow: "none",
              p: 3,
              textAlign: "center"
            }}
          >
            <Typography color="#4B5563">
              No workouts added yet. Explore workouts and add your first one!
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={2}>
            {workouts.map((workout) => (
              <Grid item xs={12} sm={6} md={4} key={workout.id}>
                <Card
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "#111827",
                    height: "100%",
                    border: "1px solid #E2EFE7",
                    borderRadius: 3,
                    boxShadow: "none"
                  }}
                >
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="h6" fontWeight={700} color="#111827">
                        {workout.name}
                      </Typography>

                      <IconButton
                        color="error"
                        onClick={() => handleDelete(workout.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>

                    <Typography color="#059669" fontWeight={600} mt={1}>
                      {workout.category}
                    </Typography>

                    <Typography color="#111827" mt={1}>
                      Duration: {workout.duration} min
                    </Typography>

                    <Typography color="#111827">
                      Burned: {workout.caloriesBurned} kcal
                    </Typography>

                    <Typography color="#6B7280" variant="body2" mt={1}>
                      Date: {workout.date}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default Workouts;