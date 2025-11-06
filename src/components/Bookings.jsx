// src/components/Bookings.jsx
import React, { useEffect, useState } from "react";
import { getJSON } from "./api";

export default function Bookings({ space }) {
  const [bookings, setBookings] = useState([]);

  useEffect(()=> {
    (async ()=>{
      try {
        const all = await getJSON("/bookings");
        const filtered = all.filter(b => b.space && b.space.id === space.id);
        // sort by startTime
        filtered.sort((a,b)=> new Date(a.startTime) - new Date(b.startTime));
        setBookings(filtered);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [space]);

  return (
    <div className="p-4">
      <h4 className="text-lg mb-2">Bookings for {space.name}</h4>
      <div className="space-y-2">
        {bookings.map(b => (
          <div key={b.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-medium">{new Date(b.startTime).toLocaleString()} → {new Date(b.endTime).toLocaleTimeString()}</div>
              <div className="text-sm text-gray-500">By: {b.user?.email}</div>
            </div>
            {/* delete button optional */}
          </div>
        ))}
        {bookings.length === 0 && <div className="text-gray-500">No bookings yet</div>}
      </div>
    </div>
  );
}
