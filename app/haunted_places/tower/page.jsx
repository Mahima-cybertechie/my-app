"use client";

import Link from "next/link";

export default function Tower() {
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
        Tower of London, England
      </h1>

      <img
        src="https://www.hauntedrooms.co.uk/wp-content/uploads/2021/02/Tower-of-London-1600x1016.jpeg"
        alt="Tower of London"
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
        The Tower of London has a millennium of dark history with executions and betrayals.
        Visitors report sightings of Anne Boleyn’s ghost and other spirits, while the tower’s
        ravens remain one of the most photographed spooky attractions.
      </p>
    </div>
  );
}
