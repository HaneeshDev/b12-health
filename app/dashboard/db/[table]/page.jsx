"use client";
import { useEffect, useState } from "react";

export default function TableViewer({ params }) {
  const { table } = params;
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/db/table/${table}`)
      .then(res => res.json())
      .then(setRows);
  }, [table]);

  const columns = rows[0] ? Object.keys(rows[0]) : [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Table: {table}</h1>

      <div className="overflow-auto border rounded-lg">
        <table className="min-w-full border-collapse">
          <thead className="bg-slate-100 dark:bg-slate-700">
            <tr>
              {columns.map(col => (
                <th key={col} className="border px-4 py-2 text-left">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-t">
                {columns.map(col => (
                  <td key={col} className="px-4 py-2 border">
                    {String(row[col] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
