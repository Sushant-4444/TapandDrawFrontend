import axios from "axios";

const API = axios.create({
  baseURL: "https://node-backend-hsr7.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.token = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error");

    // Properly reject the promise so that try/catch works
    return Promise.reject(error);
  }
);


export default API;