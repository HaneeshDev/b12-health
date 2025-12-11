"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, logout } from "../lib/auth";


export default function NavBar() {
  const path = usePathname();
  const router = useRouter();

  // State to hold user AFTER hydration
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Load user ONLY on client
  useEffect(() => {
    setUser(getUser());
    setMounted(true);
  }, []);

  // Prevent SSR mismatch by not rendering navbar until client is ready
  if (!mounted) return null;

  return (
    <header className="card header">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ fontWeight: 800, color: "var(--primary)" }}>
          HealthTracker
        </div>
        <div className="small sub">Personalized B12 Monitoring</div>
      </div>

      <nav className="nav">
        <Link href="/" className={path === "/" ? "active" : ""}>
          Home
        </Link>

        {user && (
          <Link
            href="/dashboard"
            className={path.startsWith("/dashboard") ? "active" : ""}
          >
            Dashboard
          </Link>
        )}

        {user && (
          <Link
            href="/symptoms"
            className={path.startsWith("/symptoms") ? "active" : ""}
          >
            Symptoms
          </Link>
        )}

        {user && (
          <Link
            href="/medications"
            className={path.startsWith("/medications") ? "active" : ""}
          >
            Medications
          </Link>
        )}

        {user && (
          <Link
            href="/diet"
            className={path.startsWith("/diet") ? "active" : ""}
          >
            Diet
          </Link>
        )}

        {!user && <Link href="/login">Login</Link>}
        {!user && <Link href="/register">Register</Link>}

        {user && (
          <button
            className="small-btn"
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
