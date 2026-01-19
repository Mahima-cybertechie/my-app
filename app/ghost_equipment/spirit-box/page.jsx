"use client";
import { useState, useEffect, useRef } from "react";

export default function SpiritBoxPage() {
  const boxRef = useRef(null);
  const [lights, setLights] = useState({ top: 0, right: 0, bottom: 0, left: 0 });
  const [message, setMessage] = useState("");

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    function handleMove(e) {
      if (!boxRef.current) return;

      const rect = boxRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 500; // larger = detects from further away

      // Proximity effect (0-1)
      const proximity = Math.max(0, 1 - distance / maxDistance);

      // Directional effect for each side
      const newLights = {
        top: Math.max(0, -dy / maxDistance + 0.5) * proximity,
        bottom: Math.max(0, dy / maxDistance + 0.5) * proximity,
        left: Math.max(0, -dx / maxDistance + 0.5) * proximity,
        right: Math.max(0, dx / maxDistance + 0.5) * proximity,
      };

      setLights(newLights);

      // Random chance to generate a letter if close enough
      if (proximity > 0.3 && Math.random() < 0.02) {
        setMessage((prev) => prev + letters[Math.floor(Math.random() * letters.length)]);
      }
    }

    function handleLeave() {
      setLights({ top: 0, right: 0, bottom: 0, left: 0 });
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    // Optional: clear message every few seconds
    const interval = setInterval(() => setMessage(""), 5000);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f0d1e",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ textAlign: "center", fontSize: "3rem", marginBottom: "2rem" }}>Spirit Box</h1>

      <div
        ref={boxRef}
        style={{
          position: "relative",
          width: "200px",
          height: "200px",
          backgroundColor: "#1b1832",
          border: "3px solid #555",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top light */}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "60px",
            height: "10px",
            backgroundColor: `rgba(255,0,0,${lights.top})`,
            borderRadius: "5px",
            transition: "background-color 0.1s",
          }}
        />
        {/* Bottom light */}
        <div
          style={{
            position: "absolute",
            bottom: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "60px",
            height: "10px",
            backgroundColor: `rgba(255,0,0,${lights.bottom})`,
            borderRadius: "5px",
            transition: "background-color 0.1s",
          }}
        />
        {/* Left light */}
        <div
          style={{
            position: "absolute",
            left: "-20px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "10px",
            height: "60px",
            backgroundColor: `rgba(255,0,0,${lights.left})`,
            borderRadius: "5px",
            transition: "background-color 0.1s",
          }}
        />
        {/* Right light */}
        <div
          style={{
            position: "absolute",
            right: "-20px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "10px",
            height: "60px",
            backgroundColor: `rgba(255,0,0,${lights.right})`,
            borderRadius: "5px",
            transition: "background-color 0.1s",
          }}
        />

        <span style={{ color: "#fff", fontWeight: "bold" }}>SPIRIT BOX</span>
      </div>

      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          fontSize: "1.5rem",
          minHeight: "2rem",
        }}
      >
        {message}
      </p>

      <p style={{ marginTop: "1rem", opacity: 0.7 }}>
        Move your cursor around the page to detect “spirit energy.”
      </p>
    </div>
  );
}
