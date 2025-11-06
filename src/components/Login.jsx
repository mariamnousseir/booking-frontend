// src/components/Login.jsx
import React, { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await axios.post("http://localhost:3000/auth/login", { email, password });
      const user = res.data.user ?? res.data;
      localStorage.setItem("user", JSON.stringify(user));
      if (onLogin) onLogin(user);
    } catch (e) {
      setErr("Login failed: " + (e.response?.data?.message || e.message));
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-2xl mb-4">Login</h2>
        <label className="block mb-2">
          <div className="text-sm">Email</div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </label>
        <label className="block mb-4">
          <div className="text-sm">Password</div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </label>
        {err && <div className="text-red-500 mb-2">{err}</div>}
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Login</button>
      </form>
    </div>
  );
}
