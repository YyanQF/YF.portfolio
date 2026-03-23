import { useState } from "react";
import profileImg from "../assets/profile.jpeg";

const GRID_SIZE = 4;

const HeroSection = () => {
  const [hoveredCell, setHoveredCell] = useState(null);

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", maxWidth: "1200px", width: "100%", alignItems: "center" }}>
        
        {/* Left */}
        <div>
          <p style={{ textTransform: "uppercase", letterSpacing: "0.2em", color: "#00ffc3", fontWeight: 700 }}>Portfolio — 2026</p>
          <h1 style={{ fontSize: "4rem", lineHeight: 1.1 }}>
            <span className="text-gradient-accent">Creative</span> Developer
          </h1>
          <p style={{ marginTop: "1rem", fontSize: "1.1rem", color: "#aaa" }}>
            Greetings! I'm <span style={{ color: "#f8e473" }}>Yyan</span> — an Imagineer ready to bring ideas to life through code, creativity, and interactive experiences.
          </p>
        </div>

        {/* Right: Profile Grid */}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`, gap: "2px", width: "100%", maxWidth: "400px" }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const row = Math.floor(i / GRID_SIZE);
            const col = i % GRID_SIZE;
            const isHovered = hoveredCell === i;
            return (
              <div
                key={i}
                style={{
                  backgroundImage: `url(${profileImg})`,
                  backgroundPosition: `${(col/(GRID_SIZE-1))*100}% ${(row/(GRID_SIZE-1))*100}%`,
                  backgroundSize: `${GRID_SIZE*100}%`,
                  transition: "all 0.3s ease",
                  transform: isHovered ? "scale(1.08)" : "scale(1)",
                  filter: isHovered ? "brightness(1.3)" : "brightness(0.9)",
                  cursor: "pointer",
                  aspectRatio: "1 / 1"
                }}
                onMouseEnter={() => setHoveredCell(i)}
                onMouseLeave={() => setHoveredCell(null)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;