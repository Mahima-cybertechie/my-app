"use client";
import { useState, useEffect, useRef } from "react";

export default function EMFMeterPage() {
  const [intensities, setIntensities] = useState([0, 0, 0, 0, 0]);
  const meterRef = useRef(null);

  useEffect(() => {
    function handleMove(e) {
      if (!meterRef.current) return;

      const rect = meterRef.current.getBoundingClientRect();
      const meterCenterX = rect.left + rect.width / 2;
      const meterCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - meterCenterX;
      const dy = e.clientY - meterCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const maxDistance = 600; // increase range for far-away cursor
      let normalized = Math.max(0, 1 - distance / maxDistance);

      // Non-linear curve for smoother effect
      const curve = Math.pow(normalized, 2);

      // Map to 5 bars, staggered lighting
      const newIntensities = [0, 1, 2, 3, 4].map((i) => {
        const threshold = (i + 1) / 5; // stagger
        const intensity = (curve - (threshold - 0.2)) / 0.2;
        return Math.min(Math.max(intensity, 0), 1);
      });

      setIntensities(newIntensities);
    }

    function handleLeave() {
      setIntensities([0, 0, 0, 0, 0]);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const colors = ["#2ecc71", "#a3e635", "#facc15", "#fb923c", "#ef4444"];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f0d1e",
        paddingTop: "3rem",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", fontSize: "3rem", margin: 0 }}>
        EMF Meter
      </h1>

      <div
        ref={meterRef}
        style={{
          margin: "3rem auto",
          width: "400px",
          height: "120px",
          border: "2px solid #555",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          background: "#1b1832",
        }}
      >
        {intensities.map((intensity, i) => (
          <div
            key={i}
            style={{
              width: "50px",
              height: "60px",
              borderRadius: "6px",
              backgroundColor: `rgba(${parseInt(colors[i].slice(1, 3), 16)},${parseInt(
                colors[i].slice(3, 5),
                16
              )},${parseInt(colors[i].slice(5, 7), 16)},${intensity})`,
              transition: "background-color 0.1s",
            }}
          />
        ))}
      </div>

      <p style={{ textAlign: "center", opacity: 0.8 }}>
        Move your cursor anywhere on the page — the EMF meter reacts like a real device!
      </p>
    </div>
  );
}
