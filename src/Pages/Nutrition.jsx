import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
  IconButton,
  Chip,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import FilterListIcon from "@mui/icons-material/FilterList";
import {
  addDietAPI,
  displayDietAPI,
  deleteDietAPI,
} from "../Services/apiService";

const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snacks"];

const MEAL_COLORS = {
  Breakfast: "#10B981",
  Lunch: "#F59E0B",
  Dinner: "#3B82F6",
  Snacks: "#EC4899",
};

const Nutrition = () => {
  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const [foodName, setFoodName] = useState("");
  const [mealType, setMealType] = useState("Breakfast");
  const [calories, setCalories] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [diets, setDiets] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");

  const getDiets = async () => {
    if (!user?.id) return;
    try {
      const res = await displayDietAPI(user.id);
      setDiets(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDiets();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!foodName.trim()) return;

    try {
      await addDietAPI({
        userId: user?.id,
        foodName: foodName.trim(),
        mealType,
        calories: Number(calories),
        date,
      });

      setFoodName("");
      setCalories("");
      getDiets();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDietAPI(id);
      getDiets();
    } catch (error) {
      console.log(error);
    }
  };

  const totalCalories = diets.reduce(
    (sum, item) => sum + (Number(item.calories) || 0),
    0
  );

  const dateCalories = diets
    .filter((item) => String(item.date || "").slice(0, 10) === date)
    .reduce((sum, item) => sum + (Number(item.calories) || 0), 0);

  const caloriesByMeal = MEAL_TYPES.reduce((acc, meal) => {
    acc[meal] = diets
      .filter((item) => item.mealType === meal)
      .reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
    return acc;
  }, {});

  const visibleDiets =
    activeFilter === "All"
      ? diets
      : diets.filter((item) => item.mealType === activeFilter);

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
    "& .MuiSvgIcon-root": { color: "#059669" },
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
      {/* Header + Quick Stats */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "flex-end" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{ letterSpacing: 1.5, color: "#059669", fontWeight: 700, display: "block", mb: 0.5 }}
          >
            DAILY FUEL & MACROS
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="#111827">
            <Box component="span" sx={{ color: "#10B981" }}>
              Nutrition
            </Box>{" "}
            Tracker
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          <Card
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #E2EFE7",
              borderRadius: 2,
              boxShadow: "none",
              px: 2,
              py: 1,
            }}
          >
            <Typography variant="caption" color="#6B7280">
              Selected Date ({date})
            </Typography>
            <Typography variant="h6" fontWeight="bold" color="#059669">
              {dateCalories} kcal
            </Typography>
          </Card>

          <Card
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #E2EFE7",
              borderRadius: 2,
              boxShadow: "none",
              px: 2,
              py: 1,
            }}
          >
            <Typography variant="caption" color="#6B7280">
              Total Logged
            </Typography>
            <Typography variant="h6" fontWeight="bold" color="#111827">
              {totalCalories} kcal
            </Typography>
          </Card>
        </Box>
      </Box>

      {/* Main Split: Add Meal Form (Left) + Meal Type Summary (Right) */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.5fr 1fr" },
          gap: 3,
          mb: 4,
          alignItems: "stretch",
        }}
      >
        {/* Add Meal Card */}
        <Card
          sx={{
            bgcolor: "#FFFFFF",
            color: "#111827",
            border: "1px solid #E2EFE7",
            borderRadius: 2,
            boxShadow: "none",
          }}
        >
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <RestaurantMenuIcon sx={{ color: "#10B981", fontSize: 20 }} />
              <Typography variant="h6" fontWeight="bold" color="#111827">
                Add Your Meal
              </Typography>
            </Box>
            <Typography variant="body2" color="#4B5563" mb={2.5}>
              Log what you ate along with meal category and calories.
            </Typography>

            <Box
              component="form"
              onSubmit={handleAdd}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                fullWidth
                required
                label="Food Name"
                placeholder="e.g., Chicken Rice Bowl"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                sx={inputSx}
              />

              <TextField
                select
                fullWidth
                label="Meal Type"
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                sx={inputSx}
              >
                {MEAL_TYPES.map((meal) => (
                  <MenuItem key={meal} value={meal}>
                    {meal}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                required
                type="number"
                label="Calories"
                placeholder="e.g., 450"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                sx={inputSx}
              />

              <TextField
                fullWidth
                type="date"
                label="Date"
                InputLabelProps={{ shrink: true }}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                sx={inputSx}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                sx={{
                  gridColumn: { xs: "1", sm: "1 / -1" },
                  height: 46,
                  fontWeight: "bold",
                  letterSpacing: 0.6,
                  bgcolor: "#10B981",
                  color: "#FFFFFF",
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#059669", boxShadow: "none" },
                }}
              >
                Add Meal
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Meal Breakdown Card */}
        <Card
          sx={{
            bgcolor: "#FFFFFF",
            color: "#111827",
            border: "1px solid #E2EFE7",
            borderRadius: 2,
            boxShadow: "none",
          }}
        >
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <LocalFireDepartmentIcon sx={{ color: "#10B981", fontSize: 20 }} />
              <Typography variant="h6" fontWeight="bold" color="#111827">
                Calories by Meal
              </Typography>
            </Box>
            <Typography variant="body2" color="#4B5563" mb={2}>
              Quick breakdown across your meal categories.
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {MEAL_TYPES.map((meal) => {
                const accent = MEAL_COLORS[meal] || "#10B981";
                const count = diets.filter((d) => d.mealType === meal).length;

                return (
                  <Box
                    key={meal}
                    sx={{
                      p: 1.25,
                      borderRadius: 1.5,
                      bgcolor: "#F6FBF8",
                      border: "1px solid #E2EFE7",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1.2}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor: accent,
                        }}
                      />
                      <Box>
                        <Typography variant="body2" fontWeight="bold" color="#111827">
                          {meal}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {count} {count === 1 ? "entry" : "entries"}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="subtitle2" fontWeight="bold" sx={{ color: accent }}>
                      {caloriesByMeal[meal]} kcal
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Filter Bar + Logged Meals */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <FilterListIcon sx={{ color: "#10B981", fontSize: 20 }} />
          <Typography variant="h6" fontWeight="bold" color="#111827">
            Logged Meals ({visibleDiets.length})
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {["All", ...MEAL_TYPES].map((tab) => {
            const selected = activeFilter === tab;
            return (
              <Chip
                key={tab}
                label={tab}
                clickable
                onClick={() => setActiveFilter(tab)}
                sx={{
                  bgcolor: selected ? "#10B981" : "#FFFFFF",
                  color: selected ? "#FFFFFF" : "#111827",
                  border: "1px solid",
                  borderColor: selected ? "#10B981" : "#E2EFE7",
                  fontWeight: selected ? "bold" : 500,
                  "&:hover": {
                    bgcolor: selected ? "#059669" : "#ECFDF5",
                  },
                }}
              />
            );
          })}
        </Box>
      </Box>

      {visibleDiets.length === 0 ? (
        <Card
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid #E2EFE7",
            borderRadius: 2,
            boxShadow: "none",
            py: 5,
            textAlign: "center",
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold" color="#111827">
            No Meals Logged Yet
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Add a meal above to start tracking your daily calories.
          </Typography>
        </Card>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {visibleDiets.map((diet) => {
            const badgeColor = MEAL_COLORS[diet.mealType] || "#F59E0B";

            return (
              <Card
                key={diet.id}
                sx={{
                  bgcolor: "#FFFFFF",
                  color: "#111827",
                  border: "1px solid #E2EFE7",
                  borderRadius: 2,
                  boxShadow: "none",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <CardContent>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    gap={1}
                  >
                    <Typography variant="h6" fontWeight="bold" color="#111827">
                      {diet.foodName}
                    </Typography>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(diet.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1} mt={1} mb={1.5}>
                    <Chip
                      size="small"
                      label={diet.mealType}
                      sx={{
                        bgcolor: "#F6FBF8",
                        color: badgeColor,
                        border: `1px solid ${badgeColor}66`,
                        fontWeight: 600,
                      }}
                    />
                    <Chip
                      size="small"
                      label={`${diet.calories} kcal`}
                      sx={{
                        bgcolor: "#ECFDF5",
                        color: "#059669",
                        fontWeight: "bold",
                      }}
                    />
                  </Box>

                  <Divider sx={{ borderColor: "#E2EFE7", mb: 1 }} />

                  <Typography variant="caption" color="#6B7280">
                    {diet.date}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default Nutrition;