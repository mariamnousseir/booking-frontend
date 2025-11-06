// src/components/BookingForm.jsx
import React, { useState } from "react";
import { postJSON } from "./api";

export default function BookingForm({ user, space, onBooked }) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [durationMins, setDurationMins] = useState(30);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr(""); setOk("");
    if (!user) { setErr("You must be logged in"); return; }
    if (!date) { setErr("Pick a date"); return; }

    // Construct ISO datetimes in UTC (backend expects ISO)
    const startISO = new Date(`${date}T${startTime}:00Z`).toISOString();
    const start = new Date(startISO);
    const end = new Date(start.getTime() + durationMins*60000);

    try {
      const body = {
        userId: user.id,
        spaceId: space.id,
        startTime: start.toISOString(),
        endTime: end.toISOString()
      };
      const res = await postJSON("/bookings", body);
      setOk("Booked!");
      onBooked(res);
    } catch (e) {
      setErr(e.message || "Booking failed");
    }
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-md">
      <h4 className="font-semibold mb-2">New Booking - {space.name}</h4>
      <label className="block mb-2">
        Date
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full border p-2 rounded" />
      </label>
      <label className="block mb-2">
        Start time
        <input type="time" value={startTime} onChange={e=>setStartTime(e.target.value)} className="w-full border p-2 rounded" />
      </label>
      <label className="block mb-2">
        Duration (minutes)
        <input type="number" value={durationMins} onChange={e=>setDurationMins(Number(e.target.value))} className="w-full border p-2 rounded" />
      </label>
      {err && <div className="text-red-500 mb-2">{err}</div>}
      {ok && <div className="text-green-600 mb-2">{ok}</div>}
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Book</button>
    </form>
  );
}
