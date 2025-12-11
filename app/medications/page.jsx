"use client";
import Link from "next/link";
import useSWR from "swr";
import API from "../lib/api";
import { getUser } from "../lib/auth";
import { useRouter } from "next/navigation";

const fetcher = (url) => API.get(url).then((r) => r.data);

export default function MedicationsPage() {
  const router = useRouter();
  const user = getUser();
  if (!user) {
    router.push("/login");
    return null;
  }

  const { data, mutate } = useSWR(
    `/medications/user/${user.userId}`,
    fetcher
  );

  const remove = async (id) => {
    await API.delete(`/medications/${id}`);
    mutate();
  };

  return (
    <div className="card">
      <div className="header">
        <h2>Medications</h2>
        <button className="button" onClick={() => router.push("/medications/new")}>
          + Add Medication
        </button>
      </div>

      {!data ? (
        <div className="empty">Loading...</div>
      ) : data.length === 0 ? (
        <div className="empty">No medication intake recorded yet.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Name</th>
              <th>Dosage</th>
              <th>Notes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.map((m) => (
              <tr key={m.medId}>
                <td>{m.date}</td>
                <td>{m.time}</td>
                <td>{m.medicationName}</td>
                <td>{m.dosage}</td>
                <td>{m.notes}</td>
                <td>
                  <button className="small-btn" onClick={() => remove(m.medId)}>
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
