"use client";

import Link from "next/link";

export default function Corvin() {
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
      {/* Back Link */}
      <div style={{ alignSelf: "flex-start" }}>
        <Link
          href="/haunted_places"
          style={{
            color: "#ccc",
            textDecoration: "underline",
            fontSize: "1rem",
            marginBottom: "1rem",
            transition: "color 0.3s",
          }}
        >
          ← Back to all haunted places
        </Link>
      </div>

      {/* Heading */}
      <h1
        style={{
          marginTop: "1.5rem",
          fontSize: "2.5rem",
          fontWeight: "700",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        Corvin Castle, Romania
      </h1>

      {/* Image */}
      <img
        src="https://thelittlehouseofhorrors.com/app/uploads/Corvin-Radu-Dimitrescu-Elian-via-Getty-Images-640x427.png"
        alt="Corvin Castle"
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

      {/* Description */}
      <p
        style={{
          marginTop: "2rem",
          lineHeight: "1.8",
          maxWidth: "700px",
          fontSize: "1.15rem",
          color: "#eee",
        }}
      >
        Corvin Castle is a Gothic fortress in Hunedoara, Romania, tied to legends of Vlad the Impaler.
        Visitors report cold drafts, strange noises, and an eerie presence in the castle halls.
        Its imposing towers and dark history make it one of the most haunted places in Europe.
      </p>
    </div>
  );
}
