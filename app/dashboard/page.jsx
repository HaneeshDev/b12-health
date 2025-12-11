// app/dashboard/page.jsx
"use client";
import { getUser } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function DashboardPage(){
  const router = useRouter();
  const user = getUser();
  if (!user) { router.push("/login"); return null; }

  return (
    <div>
      <div style={{display:"flex",gap:18,alignItems:"flex-start",marginBottom:10}}>
        <div className="card" style={{flex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontWeight:700}}>Welcome, {user.name}</div>
              <div className="small">Your personalized B12 tracker</div>
            </div>
          </div>
        </div>

       <div className="card">
  <div style={{fontWeight:700}}>Quick Actions</div>

  <div style={{display:"flex", flexDirection:"column", gap:10, marginTop:12}}>
    <button className="button" onClick={()=>router.push("/symptoms/new")}>
      Log Symptom
    </button>

    <button className="button" style={{background:"#16a34a"}} onClick={()=>router.push("/medications/new")}>
      Log Medication
    </button>

    <button className="button" style={{background:"#0891b2"}} onClick={()=>router.push("/diet/new")}>
      Log Diet
    </button>

    <button className="small-btn" onClick={()=>router.push("/dashboard/weekly")}>
      View Weekly Dashboard
    </button>
  </div>
</div>

      </div>

      <div className="grid">
        <div className="card">
          <h3 style={{marginBottom:8}}>Recent Symptoms</h3>
          <div className="empty">Open Symptoms history to view recent entries.</div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-3">Getting Started</h2>
        <p className="text-slate-500 mb-4">
          Welcome to your B12 Health Tracker! Start by logging your daily activities:
        </p>

        <ul className="space-y-2 text-slate-600 dark:text-slate-300">
          <li>📈 Track your symptoms and their severity</li>
          <li>💊 Log your B12 medications and supplements</li>
          <li>🥗 Record B12-rich foods in your diet</li>
        </ul>
      </div>

        

        <div className="card">
          <h3 style={{marginBottom:8}}>Recent Medication</h3>
          <div className="empty">Open Medications history to view recent entries.</div>
        </div>
      </div>
    </div>

    
  );
}
