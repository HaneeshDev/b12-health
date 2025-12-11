// app/symptoms/history/page.jsx
"use client";
import useSWR from "swr";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

const fetcher = (url)=> API.get(url).then(r=>r.data);

export default function SymptomHistory(){
  const router = useRouter();
  const user = getUser(); if(!user){ router.push("/login"); return null; }
  const {data, error, mutate} = useSWR(`/symptoms/user/${user.userId}`, fetcher);

  const remove = async (id)=> { await API.delete(`/symptoms/${id}`); mutate(); }

  if (!data) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h2>Symptoms History</h2>
        <button className="small-btn" onClick={()=>router.push("/symptoms/new")}>Add</button>
      </div>

      {data.length===0 ? <div className="empty">No symptom entries yet.</div> : (
        <table className="table">
          <thead><tr><th>Date</th><th>Time</th><th>Symptom</th><th>Severity</th><th>Notes</th><th></th></tr></thead>
          <tbody>
            {data.map(l=>(
              <tr key={l.logId}>
                <td>{l.date}</td><td>{l.time}</td><td>{l.symptom}</td><td>{l.severity}</td><td>{l.notes}</td>
                <td><button className="small-btn" onClick={()=>remove(l.logId)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
