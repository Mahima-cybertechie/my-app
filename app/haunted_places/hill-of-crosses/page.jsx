"use client";

import Link from "next/link";

export default function Hill() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "3rem",
        background: "linear-gradient(to bottom, #0f0d1e, #1a142e)",
        color: "white",
        fontFamily: "'Arial', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div style={{ alignSelf: "flex-start" }}>
        <Link
          href="/haunted_places"
          style={{ color: "#ccc", textDecoration: "underline", fontSize: "1rem" }}
        >
          ← Back to all haunted places
        </Link>
      </div>

      <h1
        style={{
          marginTop: "1.5rem",
          fontSize: "2.5rem",
          fontWeight: "700",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        Hill of Crosses, Lithuania
      </h1>

      <img
        src="https://cdn1.matadornetwork.com/blogs/1/2018/10/Hill-of-Crosses-in-Lithuania-under-fiery-red-skies-1200x850.jpg"
        alt="Hill of Crosses"
        style={{
          width: "100%",
          maxWidth: "700px",
          marginTop: "2rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
          transition: "transform 0.3s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />

      <p
        style={{
          marginTop: "2rem",
          lineHeight: "1.8",
          maxWidth: "700px",
          fontSize: "1.15rem",
          color: "#eee",
        }}
      >
        The Hill of Crosses in Lithuania holds over 200,000 crosses left by pilgrims. Locals report
        strange lights and eerie voices at night. The sacred yet unsettling atmosphere makes it
        one of the most mysterious and haunted sites in Europe.
      </p>
    </div>
  );
}
