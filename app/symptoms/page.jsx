"use client";
import Link from "next/link";
import useSWR from "swr";
import API from "../lib/api";
import { getUser } from "../lib/auth";
import { useRouter } from "next/navigation";

const fetcher = (url) => API.get(url).then((r) => r.data);

export default function SymptomsPage() {
  const router = useRouter();
  const user = getUser();
  if (!user) {
    router.push("/login");
    return null;
  }

  const { data, mutate } = useSWR(`/symptoms/user/${user.userId}`, fetcher);

  const remove = async (id) => {
    await API.delete(`/symptoms/${id}`);
    mutate();
  };

  return (
    <div className="card">
      <div className="header">
        <h2>Symptoms</h2>
        <button className="button" onClick={() => router.push("/symptoms/new")}>
          + Add Symptom
        </button>
      </div>

      {!data ? (
        <div className="empty">Loading...</div>
      ) : data.length === 0 ? (
        <div className="empty">No symptoms recorded yet.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Symptom</th>
              <th>Severity</th>
              <th>Notes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.map((s) => (
              <tr key={s.logId}>
                <td>{s.date}</td>
                <td>{s.time}</td>
                <td>{s.symptom}</td>
                <td>{s.severity}</td>
                <td>{s.notes}</td>
                <td>
                  <button className="small-btn" onClick={() => remove(s.logId)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
