"use client";

import Link from "next/link";

export default function Lizzie() {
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
          style={{
            color: "#ccc",
            textDecoration: "underline",
            fontSize: "1rem",
          }}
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
        Lizzie Borden House, Massachusetts
      </h1>

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHS8e21y-lfVhOJzUdp6J_k_-dn-_l5BD8gA&s"
        alt="Lizzie Borden House"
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
        Famous for the unsolved 1892 murders, the Lizzie Borden House is now a museum and B&B.
        Guests often report unexplained footsteps, creaks, and ghostly activity in the “murder room,”
        making it one of Massachusetts’ spookiest haunted locations.
      </p>
    </div>
  );
}
