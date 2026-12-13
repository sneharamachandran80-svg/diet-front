import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import RestaurantIcon from "@mui/icons-material/Restaurant";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { Link } from "react-router-dom";

const features = [
  {
    icon: <RestaurantIcon />,
    title: "Diet Tracking",
    description:
      "Track your daily meals, food intake and calories with ease.",
    color: "#F59E0B",
    bg: "#FEF3C7",
  },
  {
    icon: <WaterDropIcon />,
    title: "Water Tracking",
    description:
      "Monitor your daily water consumption and stay hydrated.",
    color: "#3B82F6",
    bg: "#DBEAFE",
  },
  {
    icon: <FitnessCenterIcon />,
    title: "Workout Tracking",
    description:
      "Record exercises, workout duration and calories burned.",
    color: "#10B981",
    bg: "#D1FAE5",
  },
  {
    icon: <CalendarMonthIcon />,
    title: "Daily Schedule",
    description:
      "Organize your meals and workouts with a daily schedule.",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    icon: <AssessmentIcon />,
    title: "Progress Reports",
    description:
      "Understand your progress through daily and weekly reports.",
    color: "#D97706",
    bg: "#FEF3C7",
  },
];

function Home() {
  return (
    <Box sx={{ bgcolor: "#FFFFFF", color: "#111827" }}>

      {/* HERO SECTION */}

      <Box
        sx={{
          py: { xs: 7, md: 12 },
          background: "linear-gradient(180deg, #F6FBF8 0%, #FFFFFF 100%)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1.1fr 0.9fr",
              },
              gap: 5,
              alignItems: "center",
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: "#059669",
                  fontWeight: 700,
                  letterSpacing: 2,
                  mb: 2,
                }}
              >
                YOUR DAILY WELLNESS COMPANION
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 42, md: 65 },
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "#111827",
                  mb: 3,
                }}
              >
                Eat Better.
                <Box component="span" sx={{ color: "#10B981" }}>
                  {" "}Move Better.
                </Box>
                <br />
                Live Better.
              </Typography>

              <Typography
                sx={{
                  color: "#4B5563",
                  fontSize: 17,
                  lineHeight: 1.8,
                  maxWidth: 500,
                  mb: 4,
                }}
              >
                Take control of your healthy lifestyle with NutriFlow.
                Track your meals, water intake and workouts all in one place.
              </Typography>

              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#10B981",
                    color: "#FFFFFF",
                    px: 3,
                    py: 1.5,
                    fontWeight: 700,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#059669", boxShadow: "none" },
                  }}
                >
                  Get Started
                </Button>

                <Button
                  href="#features"
                  variant="outlined"
                  sx={{
                    color: "#111827",
                    borderColor: "#D1D5DB",
                    px: 3,
                    "&:hover": {
                      borderColor: "#10B981",
                      bgcolor: "#F6FBF8",
                    },
                  }}
                >
                  Explore Features
                </Button>
              </Stack>
            </Box>

            {/* DASHBOARD PREVIEW */}

            <Paper
              elevation={0}
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E2EFE7",
                borderRadius: 5,
                p: { xs: 2.5, md: 4 },
                boxShadow: "0 12px 32px rgba(16, 185, 129, 0.06)",
              }}
            >
              <Typography
                sx={{ color: "#10B981", fontWeight: 700, mb: 1 }}
              >
                YOUR HEALTH OVERVIEW
              </Typography>

              <Typography
                variant="h5"
                sx={{ color: "#111827", fontWeight: 700, mb: 3 }}
              >
                Today's Progress
              </Typography>

              {[
                {
                  name: "Daily Calories",
                  value: "1,250 kcal",
                  progress: "65%",
                  color: "#10B981",
                  track: "#D1FAE5",
                },
                {
                  name: "Water Intake",
                  value: "1.5 / 2.5 L",
                  progress: "60%",
                  color: "#3B82F6",
                  track: "#DBEAFE",
                },
                {
                  name: "Workout",
                  value: "35 minutes",
                  progress: "75%",
                  color: "#F59E0B",
                  track: "#FEF3C7",
                },
              ].map((item) => (
                <Box key={item.name} sx={{ mb: 3 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    mb={1}
                  >
                    <Typography color="#111827" fontWeight={500}>
                      {item.name}
                    </Typography>
                    <Typography
                      sx={{ color: item.color, fontWeight: 700 }}
                    >
                      {item.value}
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      height: 9,
                      bgcolor: item.track,
                      borderRadius: 5,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: item.progress,
                        height: "100%",
                        bgcolor: item.color,
                        borderRadius: 5,
                      }}
                    />
                  </Box>
                </Box>
              ))}

              <Box
                sx={{
                  mt: 4,
                  p: 2,
                  bgcolor: "#F6FBF8",
                  border: "1px solid #E2EFE7",
                  borderRadius: 3,
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <CheckCircleIcon sx={{ color: "#10B981" }} />
                  <Typography sx={{ color: "#111827", fontWeight: 500 }}>
                    Small steps make big changes!
                  </Typography>
                </Stack>
              </Box>
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* ABOUT SECTION */}

      <Box id="about" sx={{ py: 9, bgcolor: "#F6FBF8" }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography
            sx={{ color: "#059669", fontWeight: 700, mb: 2 }}
          >
            ABOUT NUTRIFLOW
          </Typography>

          <Typography
            variant="h3"
            sx={{
              color: "#111827",
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: 30, md: 42 },
            }}
          >
            Your Health Journey,
            <Box component="span" sx={{ color: "#10B981" }}>
              {" "}Made Simple.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#4B5563",
              fontSize: 17,
              lineHeight: 1.9,
            }}
          >
            NutriFlow helps you build healthy habits and maintain
            a balanced lifestyle. Keep track of what you eat,
            how much water you drink and how active you are.
            Everything you need for your daily wellness journey
            is organized in one simple application.
          </Typography>
        </Container>
      </Box>

      {/* FEATURES SECTION */}

      <Box id="features" sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography
              sx={{ color: "#059669", fontWeight: 700, mb: 2 }}
            >
              WHAT YOU CAN DO
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: "#111827",
                fontWeight: 800,
                fontSize: { xs: 30, md: 42 },
              }}
            >
              Everything For A
              <Box component="span" sx={{ color: "#10B981" }}>
                {" "}Healthier You
              </Box>
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 3,
            }}
          >
            {features.map((feature) => (
              <Paper
                key={feature.title}
                elevation={0}
                sx={{
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2EFE7",
                  borderRadius: 4,
                  p: 3.5,
                  minHeight: 190,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    borderColor: "#10B981",
                  },
                }}
              >
                <Box
                  sx={{
                    color: feature.color,
                    bgcolor: feature.bg,
                    width: 55,
                    height: 55,
                    borderRadius: 3,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mb: 3,
                    "& svg": { fontSize: 30 },
                  }}
                >
                  {feature.icon}
                </Box>

                <Typography
                  variant="h6"
                  sx={{ color: "#111827", fontWeight: 700, mb: 1 }}
                >
                  {feature.title}
                </Typography>

                <Typography sx={{ color: "#4B5563", lineHeight: 1.7 }}>
                  {feature.description}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* HOW IT WORKS */}

      <Box sx={{ py: 9, bgcolor: "#F6FBF8" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            textAlign="center"
            sx={{
              color: "#111827",
              fontWeight: 800,
              mb: 6,
              fontSize: { xs: 30, md: 40 },
            }}
          >
            Start Your Journey In
            <Box component="span" sx={{ color: "#10B981" }}>
              {" "}3 Steps
            </Box>
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, 1fr)",
              },
              gap: 3,
            }}
          >
            {[
              ["01", "Create Your Account", "Register and set up your personal account."],
              ["02", "Track Your Activities", "Add your meals, water intake and workouts."],
              ["03", "Monitor Your Progress", "Review your daily and weekly progress."],
            ].map((step) => (
              <Paper
                key={step[0]}
                elevation={0}
                sx={{
                  bgcolor: "#FFFFFF",
                  borderRadius: 4,
                  p: 4,
                  textAlign: "center",
                  border: "1px solid #E2EFE7",
                }}
              >
                <Typography
                  sx={{
                    color: "#10B981",
                    fontSize: 42,
                    fontWeight: 800,
                    mb: 2,
                  }}
                >
                  {step[0]}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ color: "#111827", fontWeight: 700, mb: 1 }}
                >
                  {step[1]}
                </Typography>

                <Typography sx={{ color: "#4B5563", lineHeight: 1.7 }}>
                  {step[2]}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA SECTION */}

      <Container maxWidth="lg" sx={{ py: 9 }}>
        <Paper
          elevation={0}
          sx={{
            bgcolor: "#10B981",
            borderRadius: 5,
            p: { xs: 4, md: 7 },
            textAlign: "center",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: 30, md: 42 },
            }}
          >
            Ready To Build Better Habits?
          </Typography>

          <Typography
            sx={{ color: "#ECFDF5", mb: 4, fontSize: 17 }}
          >
            Start your healthy lifestyle journey with NutriFlow today.
          </Typography>

          <Button
            component={Link}
            to="/register"
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "#111827",
              color: "#FFFFFF",
              px: 4,
              py: 1.5,
              fontWeight: 700,
              "&:hover": { bgcolor: "#1F2937" },
            }}
          >
            Join NutriFlow
          </Button>
        </Paper>
      </Container>

    </Box>
  );
}

export default Home;