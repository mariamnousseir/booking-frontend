// src/components/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // backend base URL
  headers: {
    "Content-Type": "application/json",
  },
  maxBodyLength: Infinity,
  maxContentLength: Infinity,
});

// دالة GET
export async function getJSON(path) {
  const res = await api.get(path);
  return res.data;
}

// دالة POST
export async function postJSON(path, body) {
  const res = await api.post(path, body);
  return res.data;
}

export default api;



