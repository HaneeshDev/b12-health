"use client";
import { useEffect, useState } from "react";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function WeeklyDashboard() {
  const router = useRouter();
  const user = getUser();
  if (!user) { router.push("/login"); return null; }

  const [data, setData] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await API.get(`/dashboard/weekly/${user.userId}`);
      const result = res.data;

      const chartData = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split("T")[0];
        chartData.push({
          date: key,
          symptomSeverity: result.symptoms[key] || 0,
          medicationCount: result.medications[key] || 0,
          b12: result.diet[key] || 0
        });
      }
      setData(chartData);
    };
    load();
  }, []);

  return (
    <div style={{maxWidth:1100, margin:"20px auto"}}>
      <h2>Weekly Dashboard</h2>
      <h3>Symptoms</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}><CartesianGrid stroke="#ccc" /><XAxis dataKey="date"/><YAxis domain={[0,5]}/><Tooltip/><Line type="monotone" dataKey="symptomSeverity" stroke="#ff0000"/></LineChart>
      </ResponsiveContainer>

      <h3>Medication adherence</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}><CartesianGrid stroke="#ccc" /><XAxis dataKey="date"/><YAxis/><Tooltip/><Bar dataKey="medicationCount" fill="#0088ff"/></BarChart>
      </ResponsiveContainer>

      <h3>Vitamin B12 Intake</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}><CartesianGrid stroke="#ccc" /><XAxis dataKey="date"/><YAxis/><Tooltip/><Line dataKey="b12" stroke="#00cc66"/></LineChart>
      </ResponsiveContainer>
    </div>
  );
}
