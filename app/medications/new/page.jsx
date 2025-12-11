// app/medications/new/page.jsx
"use client";
import { useState } from "react";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function NewMedication(){
  const router = useRouter();
  const user = getUser(); if(!user){ router.push("/login"); return null; }

  const [name,setName] = useState("");
  const [dosage,setDosage] = useState("");
  const [notes,setNotes] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/medications", {
      userId: user.userId,
      medicationName: name, dosage,
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString(),
      notes
    });
    router.push("/medications/history");
  };

  return (
    <div className="card" style={{maxWidth:720, margin:"20px auto"}}>
      <h2>Log Medication</h2>
      <form onSubmit={submit}>
        <div className="formRow"><label className="formLabel">Medication</label><input className="formInput" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div className="formRow"><label className="formLabel">Dosage</label><input className="formInput" value={dosage} onChange={e=>setDosage(e.target.value)} /></div>
        <div className="formRow"><label className="formLabel">Notes</label><textarea className="formInput" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} /></div>
        <button className="button" type="submit">Save Medication</button>
      </form>
    </div>
  );
}
