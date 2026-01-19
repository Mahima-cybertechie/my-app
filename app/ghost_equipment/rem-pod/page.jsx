"use client";
import { useState, useEffect, useRef } from "react";

export default function REMPodPage() {
  const totalLights = 12; // total lights around the circle
  const [intensities, setIntensities] = useState(new Array(totalLights).fill(0));
  const podRef = useRef(null);
  const colors = ["#2ecc71", "#a3e635", "#facc15", "#fb923c", "#ef4444"];

  useEffect(() => {
    function handleMove(e) {
      if (!podRef.current) return;

      const rect = podRef.current.getBoundingClientRect();
      const podCenterX = rect.left + rect.width / 2;
      const podCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - podCenterX;
      const dy = e.clientY - podCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 1200;
      const normalized = Math.max(0, 1 - distance / maxDistance);

      // Angle of cursor relative to pod center
      const angle = Math.atan2(dy, dx); // -PI to PI
      const angleStep = (2 * Math.PI) / totalLights;

      const newIntensities = new Array(totalLights).fill(0);

      // Set intensity only for lights in the direction of the cursor
      for (let i = 0; i < totalLights; i++) {
        const lightAngle = i * angleStep - Math.PI / 2; // rotate to start top
        let diff = Math.abs(lightAngle - angle);
        if (diff > Math.PI) diff = 2 * Math.PI - diff; // handle wrap-around
        if (diff < angleStep / 1.5) {
          // close enough, set intensity proportional to distance
          newIntensities[i] = normalized;
        }
      }

      setIntensities(newIntensities);
    }

    function handleLeave() {
      setIntensities(new Array(totalLights).fill(0));
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f0d1e",
        paddingTop: "3rem",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", fontSize: "3rem", margin: 0 }}>REM Pod</h1>

      <div
        ref={podRef}
        style={{
          margin: "3rem auto",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          borderColor:"black",
          background: "#d5431f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {intensities.map((intensity, i) => {
          const angle = (i / totalLights) * 2 * Math.PI - Math.PI / 2;
          const radius = 120;
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);
          const color = colors[i % colors.length];

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(${x}px, ${y}px)`,
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: `rgba(${parseInt(color.slice(1, 3), 16)},${parseInt(
                  color.slice(3, 5),
                  16
                )},${parseInt(color.slice(5, 7), 16)},${intensity})`,
                transition: "background-color 0.1s",
              }}
            />
          );
        })}
      </div>

      <p style={{ textAlign: "center", opacity: 0.8, marginTop: "2rem" }}>
        Move your cursor anywhere on the page — the REM Pod lights up in the direction of the “spirit”!
      </p>
    </div>
  );
}

