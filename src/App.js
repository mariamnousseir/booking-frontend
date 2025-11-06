// src/App.js
import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Tenants from "./components/Tenants";
import Spaces from "./components/Spaces";
import Bookings from "./components/Bookings";
import BookingForm from "./components/BookingForm";

function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [tenant, setTenant] = useState(null);
  const [space, setSpace] = useState(null);

  useEffect(() => {
    if (!tenant) setSpace(null);
  }, [tenant]);

  if (!user) {
    return (
      <div>
        <Navbar user={null} onLogout={() => {}} />
        <Login onLogin={(u) => setUser(u)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={() => setUser(null)} />
      <div className="p-4">
        {!tenant && <Tenants onSelectTenant={(t) => setTenant(t)} />}
        {tenant && !space && (
          <div>
            <button
              className="mb-4 px-3 py-1 border rounded"
              onClick={() => setTenant(null)}
            >
              Back to tenants
            </button>
            <Spaces tenant={tenant} onSelectSpace={(s) => setSpace(s)} />
          </div>
        )}

        {tenant && space && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <button
                className="px-3 py-1 border rounded"
                onClick={() => setSpace(null)}
              >
                Back to spaces
              </button>
              <button
                className="px-3 py-1 border rounded"
                onClick={() => {
                  setTenant(null);
                  setSpace(null);
                }}
              >
                Back to tenants
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <BookingForm
                  user={user}
                  space={space}
                  onBooked={() => {
                    /* refresh bookings if needed */
                  }}
                />
              </div>
              <div>
                <Bookings space={space} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;







