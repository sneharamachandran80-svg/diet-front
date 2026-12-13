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
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import {
  addScheduleAPI,
  displayScheduleAPI,
  deleteScheduleAPI,
} from "../Services/apiService";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDateKey = (year, monthIndex, day) => {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
};

const formatDisplayDate = (dateStr) => {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const normalizeScheduleDate = (rawDate) => {
  if (!rawDate) return "";
  return String(rawDate).slice(0, 10);
};

const Calendar = () => {
  const user = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const todayStr = new Date().toISOString().slice(0, 10);
  const [initY, initM] = todayStr.split("-").map(Number);

  const [currentYear, setCurrentYear] = useState(initY);
  const [currentMonth, setCurrentMonth] = useState(initM - 1);
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("Diet");
  const [time, setTime] = useState("08:00");
  const [schedules, setSchedules] = useState([]);

  const getSchedules = async () => {
    if (!user?.id) return;
    try {
      const res = await displayScheduleAPI(user.id);
      setSchedules(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSchedules();
  }, []);

  const handleSelectDay = (day) => {
    const key = formatDateKey(currentYear, currentMonth, day);
    setSelectedDate(key);
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await addScheduleAPI({
        userId: user?.id,
        title: title.trim(),
        type,
        date: selectedDate,
        time,
      });

      setTitle("");
      getSchedules();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteScheduleAPI(id);
      getSchedules();
    } catch (error) {
      console.log(error);
    }
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const calendarCells = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, idx) => idx + 1),
  ];

  const countsByDate = schedules.reduce((acc, item) => {
    const key = normalizeScheduleDate(item.date);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const selectedActivities = schedules.filter(
    (item) => normalizeScheduleDate(item.date) === selectedDate
  );

  const monthLabel = new Date(currentYear, currentMonth, 1).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );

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
      {/* Header */}
      <Typography
        variant="caption"
        sx={{ letterSpacing: 1.5, color: "#059669", fontWeight: 700, display: "block", mb: 0.5 }}
      >
        YOUR DAILY ROUTINE
      </Typography>
      <Typography variant="h4" fontWeight="bold" mb={3} sx={{ color: "#111827" }}>
        <Box component="span" sx={{ color: "#10B981" }}>
          Workout
        </Box>{" "}
        Calendar
      </Typography>

      {/* Top Row */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.65fr 1fr" },
          gap: 3,
          mb: 3,
          alignItems: "start",
        }}
      >
        {/* Left: Calendar Card */}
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
            <Box display="flex" alignItems="center" gap={1} mb={2.5}>
              <IconButton
                size="small"
                onClick={handlePrevMonth}
                sx={{ color: "#059669", "&:hover": { bgcolor: "#ECFDF5" } }}
              >
                <ChevronLeftIcon />
              </IconButton>
              <Typography variant="h6" fontWeight="bold" color="#111827">
                {monthLabel}
              </Typography>
              <IconButton
                size="small"
                onClick={handleNextMonth}
                sx={{ color: "#059669", "&:hover": { bgcolor: "#ECFDF5" } }}
              >
                <ChevronRightIcon />
              </IconButton>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: 1,
                mb: 1,
                textAlign: "center",
              }}
            >
              {WEEKDAYS.map((dayName) => (
                <Typography
                  key={dayName}
                  variant="caption"
                  sx={{ color: "#6B7280", fontWeight: 600 }}
                >
                  {dayName}
                </Typography>
              ))}
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: 1,
              }}
            >
              {calendarCells.map((day, index) => {
                if (!day) {
                  return <Box key={`empty-${index}`} sx={{ height: 54 }} />;
                }

                const cellDateKey = formatDateKey(currentYear, currentMonth, day);
                const isSelected = cellDateKey === selectedDate;
                const hasActivity = (countsByDate[cellDateKey] || 0) > 0;

                return (
                  <Box
                    key={cellDateKey}
                    onClick={() => handleSelectDay(day)}
                    sx={{
                      height: 54,
                      p: 1,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      border: "1px solid",
                      borderColor: isSelected ? "#10B981" : "#E2EFE7",
                      bgcolor: isSelected ? "#10B981" : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : "#111827",
                      transition: "all 0.15s ease",
                      "&:hover": {
                        borderColor: "#10B981",
                        bgcolor: isSelected ? "#10B981" : "#F6FBF8",
                      },
                    }}
                  >
                    <Typography
                      variant="body2"
                      fontWeight={isSelected ? "bold" : 500}
                      sx={{ color: isSelected ? "#FFFFFF" : "#111827", lineHeight: 1 }}
                    >
                      {day}
                    </Typography>

                    {hasActivity ? (
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          bgcolor: isSelected ? "#FFFFFF" : "#F59E0B",
                          alignSelf: "center",
                        }}
                      />
                    ) : (
                      <Box sx={{ height: 7 }} />
                    )}
                  </Box>
                );
              })}
            </Box>

            <Box display="flex" alignItems="center" gap={2.5} mt={2.5} mb={1.5}>
              <Box display="flex" alignItems="center" gap={0.8}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#10B981",
                  }}
                />
                <Typography variant="caption" color="#4B5563">
                  Selected Date
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={0.8}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#F59E0B",
                  }}
                />
                <Typography variant="caption" color="#4B5563">
                  Workout Scheduled
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#E2EFE7", my: 1.5 }} />

            <Typography variant="body2" color="#4B5563">
              Total Scheduled Workouts:{" "}
              <Box component="span" fontWeight="bold" color="#059669">
                {schedules.length}
              </Box>
            </Typography>
          </CardContent>
        </Card>

        {/* Right: + Schedule a Workout Card */}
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
            <Typography variant="h6" fontWeight="bold" color="#111827">
              + Schedule a Workout
            </Typography>
           

            <Box
              component="form"
              onSubmit={handleAdd}
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <TextField
                fullWidth
                required
                type="date"
                label="Select Date"
                InputLabelProps={{ shrink: true }}
                value={selectedDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedDate(val);
                  if (val) {
                    const [y, m] = val.split("-").map(Number);
                    setCurrentYear(y);
                    setCurrentMonth(m - 1);
                  }
                }}
                sx={inputSx}
              />

              <TextField
                fullWidth
                required
                label="Workout Name"
                placeholder="e.g., Morning Run or Oats Bowl"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                sx={inputSx}
              />

              <TextField
                select
                fullWidth
                label="Workout Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                sx={inputSx}
              >
                <MenuItem value="Diet">Diet</MenuItem>
                <MenuItem value="Workout">Workout</MenuItem>
              </TextField>

              <TextField
                fullWidth
                required
                type="time"
                label="Workout Time"
                InputLabelProps={{ shrink: true }}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                sx={inputSx}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                sx={{
                  mt: 0.5,
                  height: 46,
                  fontWeight: "bold",
                  letterSpacing: 0.6,
                  bgcolor: "#10B981",
                  color: "#FFFFFF",
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#059669", boxShadow: "none" },
                }}
              >
                ADD TO SCHEDULE
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Bottom: Scheduled Activities Card */}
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
            <CalendarMonthIcon sx={{ color: "#10B981", fontSize: 20 }} />
            <Typography variant="h6" fontWeight="bold" color="#111827">
              Scheduled Activities
            </Typography>
            <Chip
              size="small"
              label={`${selectedActivities.length} ${
                selectedActivities.length === 1 ? "Activity" : "Activities"
              }`}
              sx={{
                bgcolor: "#ECFDF5",
                color: "#059669",
                fontWeight: 600,
              }}
            />
          </Box>

          <Typography variant="body2" color="#4B5563" mb={2.5}>
            {formatDisplayDate(selectedDate)}
          </Typography>

          {selectedActivities.length === 0 ? (
            <Box
              sx={{
                py: 5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <EventBusyIcon sx={{ fontSize: 36, color: "#9CA3AF", mb: 1 }} />
              <Typography variant="subtitle1" fontWeight="bold" color="#111827">
                No Activities Yet
              </Typography>
              <Typography variant="body2" color="#6B7280">
                No schedules found for this date.
              </Typography>
            </Box>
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
              {selectedActivities.map((item) => (
                <Card
                  key={item.id}
                  sx={{
                    bgcolor: "#F6FBF8",
                    color: "#111827",
                    border: "1px solid #E2EFE7",
                    borderRadius: 1.5,
                    boxShadow: "none",
                  }}
                >
                  <CardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="flex-start"
                    >
                      <Typography variant="h6" fontWeight="bold" color="#111827">
                        {item.title}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(item.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{ color: "#059669", mt: 0.5 }}
                    >
                      {item.type}
                    </Typography>
                    <Typography variant="body2" color="#4B5563" mt={0.5}>
                      {normalizeScheduleDate(item.date)}
                    </Typography>
                    <Typography variant="body2" color="#4B5563">
                      {item.time}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Calendar;