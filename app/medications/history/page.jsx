// app/medications/history/page.jsx
"use client";
import useSWR from "swr";
import API from "../../lib/api";
import { getUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

const fetcher = url => API.get(url).then(r=>r.data);

export default function MedicationHistory(){
  const router = useRouter();
  const user = getUser(); if(!user){ router.push("/login"); return null; }

  const {data, mutate} = useSWR(`/medications/user/${user.userId}`, fetcher);

  const remove = async (id)=> { await API.delete(`/medications/${id}`); mutate(); }

  if(!data) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h2>Medication History</h2>
        <button className="small-btn" onClick={()=>router.push("/medications/new")}>Add</button>
      </div>

      {data.length===0 ? <div className="empty">No medication logs yet.</div> : (
        <table className="table">
          <thead><tr><th>Date</th><th>Time</th><th>Name</th><th>Dosage</th><th>Notes</th><th></th></tr></thead>
          <tbody>
            {data.map(m=>(
              <tr key={m.medId}>
                <td>{m.date}</td><td>{m.time}</td><td>{m.medicationName}</td><td>{m.dosage}</td><td>{m.notes}</td>
                <td><button className="small-btn" onClick={()=>remove(m.medId)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
