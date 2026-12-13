import axiosService from "../Api/axiosService";

// AUTH APIs
export const registerAPI = (data) =>
  axiosService("POST", "/users", data);

export const loginAPI = async (email, password) => {
  const response = await axiosService(
    "GET",
    `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
  );
  return response;
};

// NUTRITION APIs
export const addDietAPI = (data) =>
  axiosService("POST", "/diets", data);

export const displayDietAPI = (userId) =>
  axiosService("GET", `/diets?userId=${userId}`);

export const deleteDietAPI = (id) =>
  axiosService("DELETE", `/diets/${id}`);

export const editDietAPI = (id, data) =>
  axiosService("PATCH", `/diets/${id}`, data);

// WORKOUT APIs
export const addWorkoutAPI = (data) =>
  axiosService("POST", "/workouts", data);

export const displayWorkoutAPI = (userId) =>
  axiosService("GET", `/workouts?userId=${userId}`);

export const deleteWorkoutAPI = (id) =>
  axiosService("DELETE", `/workouts/${id}`);

export const editWorkoutAPI = (id, data) =>
  axiosService("PATCH", `/workouts/${id}`, data);

// WATER APIs
export const addWaterAPI = (data) =>
  axiosService("POST", "/water", data);

export const displayWaterAPI = (userId) =>
  axiosService("GET", `/water?userId=${userId}`);

export const deleteWaterAPI = (id) =>
  axiosService("DELETE", `/water/${id}`);

// CALENDAR APIs
export const addScheduleAPI = (data) =>
  axiosService("POST", "/schedules", data);

export const displayScheduleAPI = (userId) =>
  axiosService("GET", `/schedules?userId=${userId}`);

export const deleteScheduleAPI = (id) =>
  axiosService("DELETE", `/schedules/${id}`);

export const editScheduleAPI = (id, data) =>
  axiosService("PATCH", `/schedules/${id}`, data);

// REPORT APIs
export const displayDietReportAPI = (userId) =>
  axiosService("GET", `/diets?userId=${userId}`);

export const displayWorkoutReportAPI = (userId) =>
  axiosService("GET", `/workouts?userId=${userId}`);

export const displayWaterReportAPI = (userId) =>
  axiosService("GET", `/water?userId=${userId}`);