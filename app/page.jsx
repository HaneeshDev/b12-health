"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d7f8f1, #e8fffa)",
        padding: "0 40px",
        fontFamily: "Inter, sans-serif"
      }}
    >
      {/* ==================== NAVBAR ==================== */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 0",
        }}
      >
        <h2 style={{ fontWeight: 800, fontSize: "26px", color: "#0b6e6e" }}>
          HealthTracker
        </h2>

        <div style={{ display: "flex", gap: "32px", fontSize: "17px" }}>
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/dashboard" className="nav-link">Dashboard</Link>
          <Link href="/symptoms" className="nav-link">Symptoms</Link>
          <Link href="/medications" className="nav-link">Medications</Link>
          <Link href="/diet" className="nav-link">Diet</Link>
          <Link href="/register" className="nav-btn">Register</Link>
        </div>
      </nav>

      {/* =============== HERO SECTION =============== */}
      <section
        style={{
          marginTop: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "30px 0",
          gap: "50px",
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontSize: "55px",
              fontWeight: 800,
              color: "#034d4d",
              lineHeight: "1.2",
            }}
          >
            Smarter Vitamin B12 <br /> Tracking for Better Health
          </h1>

          <p
            style={{
              marginTop: "16px",
              fontSize: "19px",
              color: "#084c4c",
              opacity: 0.8,
              maxWidth: "500px",
            }}
          >
            A beautifully designed platform to monitor symptoms, medication,
            B12 intake, and long-term health patterns — built for patients
            and clinicians.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 30,
            }}
          >
            <Link
              href="/register"
              style={{
                padding: "12px 28px",
                background: "#0b6e6e",
                color: "white",
                borderRadius: "10px",
                fontWeight: 600,
                boxShadow: "0 4px 14px rgba(0,0,0,0.15)"
              }}
            >
              Get Started
            </Link>

            <Link
              href="/dashboard"
              style={{
                padding: "12px 28px",
                background: "white",
                border: "1px solid #0b6e6e",
                borderRadius: "10px",
                fontWeight: 600,
                color: "#0b6e6e",
              }}
            >
              Open Dashboard
            </Link>
          </div>

          <div style={{ marginTop: 35 }}>
            <div
              style={{
                padding: "18px",
                borderRadius: "15px",
                background: "rgba(255,255,255,0.5)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <strong style={{ color: "#045c5c" }}>📈 Weekly Insights</strong>
              <span style={{ fontSize: "14px", opacity: 0.75 }}>
                Symptom trends, diet gaps & medication adherence at a glance.
              </span>
              <span style={{ marginLeft: "auto", color: "#ff4b4b" }}>● Live</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              width: "100%",
              height: "380px",
              background: "url('/hero.jpg') center/cover",
              borderRadius: "20px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
            }}
          />
        </div>
      </section>

      {/* =============== FEATURES ================= */}
      <section style={{ marginTop: "70px" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: 700,
            marginBottom: "25px",
            color: "#055d5d"
          }}
        >
          Why Choose HealthTracker?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 26,
          }}
        >
          {[
            ["📊 Weekly Insights", "View all health trends in a unified dashboard."],
            ["💊 Medication Tracking", "Log dosage, timing & adherence easily."],
            ["🥗 Diet Monitoring", "Track Vitamin B12 intake visually."],
            ["📝 Symptom Logging", "Record symptoms with severity levels."],
            ["📱 Modern UI", "Smooth, fast, Next.js-powered interface."],
            ["🔐 Secure Data", "Encrypted & privacy-focused storage."],
          ].map(([title, desc], i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.55)",
                padding: "22px",
                borderRadius: "16px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
                transition: "transform .25s ease",
              }}
              className="feature-card"
            >
              <h3 style={{ color: "#034d4d", fontWeight: 700 }}>{title}</h3>
              <p style={{ fontSize: "14px", opacity: 0.75 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =============== MODULE GRID =============== */}
      <section style={{ marginTop: "70px" }}>
        <h2
          style={{
            fontSize: "34px",
            fontWeight: 700,
            marginBottom: "25px",
            color: "#055d5d",
          }}
        >
          Explore Modules
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 30,
          }}
        >
          {[
            ["Symptoms Module", "Track symptoms & severity daily.", "/symptoms"],
            ["Medications Module", "Log dosage, schedule & medication history.", "/medications"],
            ["Diet Module", "Track B12 intake & nutritional patterns.", "/diet"],
          ].map(([title, desc, href], i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.55)",
                padding: "26px",
                borderRadius: "18px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ color: "#034d4d", fontWeight: 700 }}>{title}</h3>
              <p style={{ fontSize: "14px", opacity: 0.75 }}>{desc}</p>

              <Link
                href={href}
                style={{
                  marginTop: "14px",
                  display: "inline-block",
                  padding: "10px 20px",
                  background: "#0b6e6e",
                  color: "white",
                  borderRadius: "10px",
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
              >
                Open →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* =============== FOOTER =============== */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "80px",
          padding: "25px 0",
          fontSize: "15px",
          color: "#0a4f4f",
          opacity: 0.7,
        }}
      >
        © {new Date().getFullYear()} HealthTracker — Designed for Modern B12 Care.
      </footer>
    </div>
  );
}
