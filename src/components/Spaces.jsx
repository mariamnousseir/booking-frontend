// src/components/Spaces.jsx
import React, { useEffect, useState } from "react";
import { getJSON } from "./api";

export default function Spaces({ tenant, onSelectSpace }) {
  const [spaces, setSpaces] = useState([]);

  useEffect(()=> {
    (async ()=> {
      try {
        const all = await getJSON("/spaces");
        // filter by tenant.id
        const s = all.filter(sp => sp.tenant && sp.tenant.id === tenant.id);
        setSpaces(s);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [tenant]);

  return (
    <div className="p-4">
      <h3 className="text-xl mb-3">Spaces for {tenant.name}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {spaces.map(s => (
          <div key={s.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{s.name}</div>
            </div>
            <button onClick={()=>onSelectSpace(s)} className="px-3 py-1 bg-indigo-600 text-white rounded">View Slots</button>
          </div>
        ))}
      </div>
    </div>
  );
}
