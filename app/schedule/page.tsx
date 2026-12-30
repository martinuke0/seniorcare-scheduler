"use client";

import { useState } from "react";

type Visit = {
  id: string;
  caregiver: string;
  client: string;
  time: string;
  notes: string;
};

const seed: Visit[] = [
  { id: "1", caregiver: "Maria L.", client: "Helen K. (Mom)", time: "Mon 9:00 AM", notes: "Medication + breakfast" },
  { id: "2", caregiver: "James T.", client: "Helen K. (Mom)", time: "Wed 2:00 PM", notes: "Physical therapy assist" },
];

export default function Schedule() {
  const [visits, setVisits] = useState(seed);
  const [newVisit, setNewVisit] = useState({ caregiver: "", client: "", time: "", notes: "" });

  const add = () => {
    if (!newVisit.caregiver) return;
    setVisits([...visits, { ...newVisit, id: Date.now().toString() }]);
    setNewVisit({ caregiver: "", client: "", time: "", notes: "" });
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Care Schedule</h1>
      <div className="space-y-3 mb-8">
        {visits.map(v => (
          <div key={v.id} className="bg-white p-4 rounded border flex justify-between">
            <div>
              <strong>{v.time}</strong> — {v.caregiver} with {v.client}
              <p className="text-sm text-slate-500">{v.notes}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white p-4 rounded border space-y-2">
        <input className="border p-2 w-full" placeholder="Caregiver" value={newVisit.caregiver} onChange={e => setNewVisit({...newVisit, caregiver: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Client" value={newVisit.client} onChange={e => setNewVisit({...newVisit, client: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Time" value={newVisit.time} onChange={e => setNewVisit({...newVisit, time: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Notes" value={newVisit.notes} onChange={e => setNewVisit({...newVisit, notes: e.target.value})} />
        <button onClick={add} className="bg-slate-800 text-white px-4 py-2 rounded">Add Visit</button>
      </div>
    </div>
  );
}
