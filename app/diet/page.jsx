"use client";
import useSWR from "swr";
import API from "../lib/api";
import { getUser } from "../lib/auth";
import { useRouter } from "next/navigation";

const fetcher = url => API.get(url).then(r => r.data);

export default function DietPage() {
  const router = useRouter();
  const user = getUser();
  if (!user) { router.push("/login"); return null; }

  const { data, mutate } = useSWR(`/diet/user/${user.userId}`, fetcher);

  const remove = async (id) => {
    await API.delete(`/diet/${id}`);
    mutate();
  };

  return (
    <div className="card">
      <div className="header">
        <h2>Diet Tracking</h2>
        <button className="button" onClick={() => router.push("/diet/new")}>
          + Add Diet Entry
        </button>
      </div>

      {!data ? (
        <div className="empty">Loading...</div>
      ) : data.length === 0 ? (
        <div className="empty">No diet entries yet.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Food</th>
              <th>Quantity</th>
              <th>B12 (µg)</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {data.map((d) => (
              <tr key={d.dietId}>
                <td>{d.date}</td>
                <td>{d.foodItem}</td>
                <td>{d.quantity}</td>
                <td>{d.vitaminB12Value}</td>

                <td>
                  <button className="small-btn" onClick={() => remove(d.dietId)}>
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
