
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", 
  headers: {
    "Content-Type": "application/json",
  },
  maxBodyLength: Infinity,
  maxContentLength: Infinity,
});


export async function getJSON(path) {
  const res = await api.get(path);
  return res.data;
}


export async function postJSON(path, body) {
  const res = await api.post(path, body);
  return res.data;
}

export default api;



