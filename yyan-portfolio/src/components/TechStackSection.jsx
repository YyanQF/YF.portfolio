import React from "react";

const categories = [
  {
    title: "Frontend",
    techs: ["React", "JavaScript", "Next.js", "Three.js", "Framer Motion"],
  },
  {
    title: "Backend",
    techs: ["Node.js", "Django", "Python", "REST APIs"],
  },
  {
    title: "Database & Tools",
    techs: ["PostgreSQL", "MongoDB", "Github", "Figma", "Canva"],
  },
];

const TechStackSection = () => {
  return (
    <section id="tech" style={{ textAlign: "center", maxWidth: "1000px", margin: "0 auto" }}>
      <p style={{ color: "#00ffc3", textTransform: "uppercase", letterSpacing: "0.3em", fontWeight: 700 }}>
        Tech Stack
      </p>
      <h2 style={{ fontSize: "3rem", margin: "1rem 0" }}>
        Tools I <span className="text-gradient-accent">Work With</span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginTop: "3rem",
        }}
      >
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="glass-card"
            style={{
              padding: "2rem",
              transition: "all 0.3s ease",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem" }}>{cat.title}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {cat.techs.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: "0.8rem",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStackSection;