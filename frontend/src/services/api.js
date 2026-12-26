
import axios from "axios";

const API = axios.create({
  baseURL: "http://10.101.155.55:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token to protected API requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
