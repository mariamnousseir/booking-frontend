// src/components/Navbar.jsx
import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <div className="font-bold">Booking Frontend</div>
      <div className="flex items-center gap-4">
        {user && <div className="text-sm">Hi, {user.email}</div>}
        {user ? (
          <button onClick={() => { localStorage.removeItem("user"); onLogout(); }} className="px-3 py-1 border rounded">Logout</button>
        ) : null}
      </div>
    </div>
  );
}
