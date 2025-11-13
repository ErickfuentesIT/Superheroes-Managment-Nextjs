import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7088/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
