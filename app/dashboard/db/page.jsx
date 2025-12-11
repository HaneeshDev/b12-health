"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DBTablesPage() {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/db/tables")
      .then(res => res.json())
      .then(setTables);
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">SQLite Database Tables</h1>

      <div className="grid gap-4">
        {tables.map((table) => (
          <Link
            key={table}
            href={`/dashboard/db/${table}`}
            className="block p-4 rounded-lg shadow bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            {table}
          </Link>
        ))}
      </div>
    </div>
  );
}
