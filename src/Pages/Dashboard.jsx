import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  LinearProgress,
  CircularProgress,
  Chip,
} from "@mui/material";

import {
  Restaurant,
  FitnessCenter,
  WaterDrop,
  LocalFireDepartment,
  Bedtime,
  DirectionsRun,
  ArrowForward,
  TrendingUp,
  Favorite,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import {
  displayDietAPI,
  displayWorkoutAPI,
  displayWaterAPI,
} from "../Services/apiService";

const green = "#10B981";
const bg = "#FFFFFF";
const cardBg = "#F6FBF8";
const textColor = "#111827";

const workoutCategories = [
  // {
  //   title: "CARDIO",
  //   subtitle: "Improve your endurance",
  //   image:
  //     "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=900",
  // },
  // {
  //   title: "YOGA",
  //   subtitle: "Balance body and mind",
  //   image:
  //     "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900",
  // },
  // {
  //   title: "DANCE",
  //   subtitle: "Move with energy",
  //   image:
  //     "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=900",
  // },
  // {
  //   title: "STRENGTH",
  //   subtitle: "Build your strength",
  //   image:
  //     "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
  // },
];

const habits = [
  {
    icon: <WaterDrop sx={{ color: "#3B82F6", fontSize: 30 }} />,
    title: "Stay Hydrated",
    description: "Drink enough water throughout your day.",
  },
  {
    icon: <Restaurant sx={{ color: "#F59E0B", fontSize: 30 }} />,
    title: "Eat Healthy",
    description: "Choose balanced meals for a healthy body.",
  },
  {
    icon: <Bedtime sx={{ color: "#059669", fontSize: 30 }} />,
    title: "Sleep Well",
    description: "Give your body enough time to recover.",
  },
  {
    icon: <DirectionsRun sx={{ color: green, fontSize: 30 }} />,
    title: "Stay Active",
    description: "Make movement a part of your daily routine.",
  },
];

const isToday = (item) => {
  const dateValue =
    item.date || item.createdAt || item.consumedAt || item.time;

  if (!dateValue) return true;

  return new Date(dateValue).toDateString() === new Date().toDateString();
};

const Dashboard = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [diet, setDiet] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [water, setWater] = useState([]);

  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");
  const userName = user?.name || user?.username || "User";

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const [dietRes, workoutRes, waterRes] = await Promise.all([
          displayDietAPI(user.id),
          displayWorkoutAPI(user.id),
          displayWaterAPI(user.id),
        ]);

        setDiet(dietRes.data || []);
        setWorkouts(workoutRes.data || []);
        setWater(waterRes.data || []);
      } catch (error) {
        console.log("Dashboard API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const todayDiet = diet.filter(isToday);
  const todayWorkouts = workouts.filter(isToday);
  const todayWater = water.filter(isToday);

  const totalCalories = todayDiet.reduce(
    (total, item) => total + Number(item.calories || 0),
    0
  );

  const burnedCalories = todayWorkouts.reduce(
    (total, item) =>
      total +
      Number(item.caloriesBurned || item.calories || 0),
    0
  );

  const waterAmount = todayWater.reduce(
    (total, item) =>
      total + Number(item.amount || item.quantity || item.ml || 0),
    0
  );

  const waterGoal = 2500;
  const waterProgress = Math.min((waterAmount / waterGoal) * 100, 100);

  const summaryCards = [
    {
      title: "Calories Intake",
      value: totalCalories,
      unit: "kcal",
      icon: <LocalFireDepartment />,
      color: "#F59E0B",
      path: "/nutrition",
    },
    {
      title: "Meals Added",
      value: todayDiet.length,
      unit: "meals",
      icon: <Restaurant />,
      color: "#10B981",
      path: "/nutrition",
    },
    {
      title: "Workouts",
      value: todayWorkouts.length,
      unit: "sessions",
      icon: <FitnessCenter />,
      color: "#3B82F6",
      path: "/workouts",
    },
    {
      title: "Calories Burned",
      value: burnedCalories,
      unit: "kcal",
      icon: <TrendingUp />,
      color: "#059669",
      path: "/workouts",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: bg,
        color: textColor,
        pb: 7,
      }}
    >
      <Container maxWidth="xl" sx={{ pt: 4 }}>

        {/* Welcome section */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              variant="body2"
              sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2, mb: 1 }}
            >
              YOUR HEALTH JOURNEY
            </Typography>

            <Typography
              variant="h4"
              fontWeight={800}
              sx={{ color: "#111827" }}
            >
              Welcome back
            </Typography>

            <Typography sx={{ color: "#4B5563", mt: 1 }}>
              Small steps every day lead to big changes.
            </Typography>
          </Box>

          <Chip
            icon={<Favorite sx={{ color: `${green} !important` }} />}
            label="Healthy Lifestyle"
            sx={{
              color: "#059669",
              background: "#ECFDF5",
              border: "1px solid #A7F3D0",
              fontWeight: 600,
              p: 2,
            }}
          />
        </Stack>

        {/* Explore Workouts */}
        <Box sx={{ mb: 5 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 2 }}
          >
            {/* <Box>
              <Typography
                variant="overline"
                sx={{ color: "#059669", letterSpacing: 2 }}
              >
                FIND YOUR MOVEMENT
              </Typography>
              <Typography variant="h5" fontWeight={700} color="#111827">
                Explore Workouts
              </Typography>
            </Box> */}

            {/* <Button
              endIcon={<ArrowForward />}
              onClick={() => navigate("/workouts")}
              sx={{ color: "#059669" }}
            >
              View All
            </Button> */}
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 1fr",
                sm: "repeat(4, 1fr)",
              },
              gap: 2,
            }}
          >
            {workoutCategories.map((item) => (
              <Card
                key={item.title}
                onClick={() => navigate("/workouts")}
                sx={{
                  height: { xs: 145, sm: 190 },
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 2,
                  border: "1px solid #E2EFE7",
                  cursor: "pointer",
                  backgroundImage: `linear-gradient(0deg, rgba(17, 24, 39, 0.82), rgba(0,0,0,.08)), url(${item.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 25px rgba(16, 185, 129, 0.16)",
                  },
                }}
              >
                <Box sx={{ position: "absolute", bottom: 18, left: 18 }}>
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    color="#FFFFFF"
                  >
                    {item.title}
                  </Typography>
                  <Typography variant="caption" color="#E5E7EB">
                    {item.subtitle}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Hero section */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.5fr 1fr" },
            background: cardBg,
            border: "1px solid #E2EFE7",
            borderRadius: 3,
            overflow: "hidden",
            mb: 5,
            minHeight: { xs: "auto", md: 300 },
          }}
        >
          <Box
            sx={{
              minHeight: 250,
              backgroundImage:
                "linear-gradient(90deg, rgba(17,24,39,0.22), rgba(17,24,39,0.05)), url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <Stack
            justifyContent="center"
            sx={{ p: { xs: 3, md: 5 } }}
          >
            <Typography
              variant="overline"
              sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2 }}
            >
              DAILY MOTIVATION
            </Typography>

            <Typography
              variant="h3"
              fontWeight={900}
              color="#111827"
              sx={{ lineHeight: 1.1, mt: 1 }}
            >
              DON'T STOP
              <br />
              WHEN YOU'RE
              <br />
              <Box component="span" sx={{ color: green }}>
                TIRED.
              </Box>
            </Typography>

            <Typography
              sx={{ color: "#4B5563", mt: 2, mb: 3, maxWidth: 350 }}
            >
              Your health is your greatest investment. Keep moving,
              keep growing and become a healthier version of yourself.
            </Typography>

            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={() => navigate("/workouts")}
              sx={{
                alignSelf: "flex-start",
                background: green,
                color: "#FFFFFF",
                fontWeight: 800,
                px: 3,
                boxShadow: "none",
                "&:hover": { background: "#059669", boxShadow: "none" },
              }}
            >
              START WORKOUT
            </Button>
          </Stack>
        </Box>

        {/* Small habits */}
        <Box sx={{ mb: 5 }}>
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2 }}
            >
              BUILD A HEALTHIER ROUTINE
            </Typography>

            <Typography variant="h5" fontWeight={800} color="#111827">
              Small Habits.{" "}
              <Box component="span" sx={{ color: green }}>
                Big Changes.
              </Box>
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 1fr",
                md: "repeat(4, 1fr)",
              },
              gap: 2,
            }}
          >
            {habits.map((habit) => (
              <Card
                key={habit.title}
                sx={{
                  background: "#FFFFFF",
                  border: "1px solid #E2EFE7",
                  borderRadius: 2,
                  textAlign: "center",
                  p: 2,
                  minHeight: 145,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "none",
                  transition: "0.3s",
                  "&:hover": {
                    borderColor: green,
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  {habit.icon}
                  <Typography
                    fontWeight={700}
                    color="#111827"
                    sx={{ mt: 1 }}
                  >
                    {habit.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#4B5563" }}
                  >
                    {habit.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

       

        {/* Workout sessions banner */}
        <Box sx={{ mb: 4 }}>
          

          <Box
            sx={{
              minHeight: 190,
              borderRadius: 3,
              border: "1px solid #E2EFE7",
              overflow: "hidden",
              backgroundImage:
                "linear-gradient(90deg, rgba(246, 251, 248, 0.94), rgba(246, 251, 248, 0.65)), url(https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1400)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              p: { xs: 3, md: 5 },
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: "#059669", fontWeight: 700, letterSpacing: 2 }}
              >
                READY TO GET STARTED?
              </Typography>

              <Typography
                variant="h4"
                fontWeight={900}
                color="#111827"
                sx={{ my: 1 }}
              >
                MAKE YOUR MOVE.
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate("/workouts")}
                sx={{
                  mt: 1,
                  background: green,
                  color: "#FFFFFF",
                  fontWeight: 800,
                  boxShadow: "none",
                  "&:hover": { background: "#059669", boxShadow: "none" },
                }}
              >
                VIEW WORKOUTS
              </Button>
            </Box>
          </Box>
        </Box>

      </Container>
    </Box>
  );
};

export default Dashboard;