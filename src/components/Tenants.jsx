// src/components/Tenants.jsx
import React, { useEffect, useState } from "react";
import { getJSON } from "./api";

export default function Tenants({ onSelectTenant }) {
  const [tenants, setTenants] = useState([]);

  useEffect(()=> {
    (async ()=> {
      try {
        const t = await getJSON("/tenants");
        setTenants(t);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <div className="p-4">
      <h3 className="text-xl mb-3">Tenants</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tenants.map(t => (
          <div key={t.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{t.name}</div>
              <div className="text-sm text-gray-500">{t.email}</div>
            </div>
            <button onClick={()=>onSelectTenant(t)} className="px-3 py-1 bg-green-600 text-white rounded">Open</button>
          </div>
        ))}
      </div>
    </div>
  );
}
