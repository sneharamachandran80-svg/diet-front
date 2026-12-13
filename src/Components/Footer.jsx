import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  IconButton,
  Divider,
  Link,
} from "@mui/material";

import {
  FitnessCenter,
  Facebook,
  Instagram,
  Twitter,
  KeyboardArrowUp,
  Favorite,
} from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#111827",
        color: "#F9FAFB",
        pt: 7,
        pb: 3,
        borderTop: "3px solid #10B981",
      }}
    >
      <Container maxWidth="lg">

        <Grid container spacing={5}>

          {/* LOGO AND DESCRIPTION */}
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={1} alignItems="center">

              <Typography
                variant="h5"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 900,
                  letterSpacing: 2,
                  cursor: "pointer",
                  "& span": { color: "#10B981" },
                }}
              >
                NUTRIFLOW<span>.</span>
              </Typography>
            </Stack>

            <Typography
              sx={{
                color: "#9CA3AF",
                mt: 2,
                lineHeight: 1.8,
                maxWidth: 330,
              }}
            >
              Your personal health companion. Track your meals,
              workouts and daily activities to build a healthier lifestyle.
            </Typography>

            <Stack direction="row" spacing={1} mt={2}>
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <IconButton
                  key={index}
                  sx={{
                    color: "#34D399",
                    bgcolor: "#1F2937",
                    border: "1px solid #374151",
                    "&:hover": {
                      bgcolor: "#10B981",
                      color: "#FFFFFF",
                      borderColor: "#10B981",
                    },
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* QUICK LINKS */}
          <Grid item xs={6} md={2}>
            <Typography fontWeight={700} color="#FFFFFF" mb={2}>
              Quick Links
            </Typography>

            <Stack spacing={1.5}>
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Features", "#features"],
               
              ].map(([name, href]) => (
                <Link
                  key={name}
                  href={href}
                  underline="none"
                  sx={{
                    color: "#9CA3AF",
                    "&:hover": { color: "#34D399" },
                  }}
                >
                  {name}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* FEATURES */}
          <Grid item xs={6} md={3}>
            <Typography fontWeight={700} color="#FFFFFF" mb={2}>
              Our Features
            </Typography>

            <Stack spacing={1.5}>
              {[
                "Diet Tracking",
                "Workout Tracking",
                "Water Tracker",
               
                "Progress Reports",
              ].map((item) => (
                <Typography
                  key={item}
                  sx={{
                    color: "#9CA3AF",
                    "&:hover": { color: "#34D399" },
                    cursor: "pointer",
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* CONTACT */}
          <Grid item xs={12} md={3}>
            <Typography fontWeight={700} color="#FFFFFF" mb={2}>
              Get In Touch
            </Typography>

            <Typography color="#9CA3AF" lineHeight={2}>
              Have questions or feedback?
              <br />
              We would love to hear from you.
            </Typography>

            <Typography
              sx={{ color: "#34D399", fontWeight: 600, mt: 2 }}
            >
              support@NutriFlow.com
            </Typography>
          </Grid>

        </Grid>

        <Divider sx={{ borderColor: "#1F2937", my: 4 }} />

        {/* BOTTOM FOOTER */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body2" color="#9CA3AF">
            © {new Date().getFullYear()} NUTRIFLOW. All Rights Reserved.
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" color="#9CA3AF">
              Made with
            </Typography>
            <Favorite sx={{ color: "#10B981", fontSize: 16 }} />
            <Typography variant="body2" color="#9CA3AF">
              for a healthier life
            </Typography>
          </Stack>
        </Stack>

      </Container>
    </Box>
  );
};

export default Footer;