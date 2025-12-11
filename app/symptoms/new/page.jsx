// app/symptoms/new/page.jsx
"use client";
import { useState } from "react";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function NewSymptom() {
  const router = useRouter();
  const user = getUser();
  if (!user) {
    router.push("/login");
    return null;
  }

  const symptomOptions = [
    "Fatigue",
    "Weakness",
    "Tingling",
    "Numbness",
    "Memory Issues",
    "Mood Changes",
    "Pale Skin",
    "Shortness of Breath",
    "Dizziness",
  ];

  const severityOptions = ["Mild", "Moderate", "Severe"];

  const [form, setForm] = useState({
    date: "",
    symptom: "",
    severity: "",
    notes: "",
  });

  const [err, setErr] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/symptoms", {
        userId: user.userId,
        date: form.date,
        symptom: form.symptom,
        severity: form.severity,
        notes: form.notes,
        time: new Date().toLocaleTimeString(), // backend accepts time
      });

      router.push("/symptoms/history");
    } catch (error) {
      console.log(error);
      setErr("Failed to save symptom");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 720, margin: "20px auto" }}>
      <h2 className="h1 mb-3">Log New Symptom</h2>

      {err && <div style={{ color: "red", marginBottom: 10 }}>{err}</div>}

      <form onSubmit={submit}>

        {/* DATE */}
        <div className="formRow">
          <label className="formLabel">Date</label>
          <input
            type="date"
            name="date"
            className="formInput"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* SYMPTOM */}
        <div className="formRow">
          <label className="formLabel">Symptom</label>
          <select
            name="symptom"
            className="formInput"
            value={form.symptom}
            onChange={handleChange}
            required
          >
            <option value="">Select Symptom</option>
            {symptomOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* SEVERITY */}
        <div className="formRow">
          <label className="formLabel">Severity</label>
          <select
            name="severity"
            className="formInput"
            value={form.severity}
            onChange={handleChange}
            required
          >
            <option value="">Select Severity</option>
            {severityOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* NOTES */}
        <div className="formRow">
          <label className="formLabel">Notes</label>
          <textarea
            name="notes"
            rows={4}
            className="formInput"
            value={form.notes}
            onChange={handleChange}
            placeholder="Describe the symptom, triggers, patterns..."
          />
        </div>

        <button className="button" type="submit" style={{ marginTop: 12 }}>
          Save Symptom
        </button>

      </form>
    </div>
  );
}
