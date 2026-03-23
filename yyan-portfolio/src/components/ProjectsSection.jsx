import React from "react";
import { Link } from "react-router-dom";

import galleryImg from "../assets/project-gallery.png";
import dashboardImg from "../assets/project-dashboard.png";
import generativeImg from "../assets/project-generative.jpeg";
import gameImg from "../assets/project-game.jpeg";

const projects = [
  {
    id: "gingy-yarn",
    title: "Gingy yarn",
    description: "gingy",
    image: galleryImg,
    tags: ["Three.js", "React", "CSS 3D"],
  },
  {
    id: "meow",
    title: "Meow",
    description: "meow",
    image: dashboardImg,
    tags: ["React", "D3.js", "WebSocket"],
  },
  {
    id: "quest-cure",
    title: "A Quest to Find Cure",
    description: "A visual novel.",
    image: generativeImg,
    tags: ["p5.js", "Canvas", "GLSL"],
  },
  {
    id: "stray-cat",
    title: "Stray Cat's Adventure",
    description: "A cat game",
    image: gameImg,
    tags: ["Three.js", "WebGL", "Blender"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <p style={{ textAlign: "center", color: "#00ffc3", textTransform: "uppercase", letterSpacing: "0.3em", fontWeight: 700 }}>
        Projects
      </p>

      <h2 style={{ textAlign: "center", fontSize: "3rem", margin: "1rem 0" }}>
        Featured <span className="text-gradient-accent">Work</span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginTop: "3rem",
        }}
      >
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className="glass-card"
            style={{
              overflow: "hidden",
              textDecoration: "none",
              color: "inherit",
              transition: "all 0.3s ease",
            }}
          >
            <div style={{ height: "200px", overflow: "hidden" }}>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s",
                }}
              />
            </div>

            <div style={{ padding: "1rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                {project.title}
              </h3>

              <p style={{ fontSize: "0.9rem", color: "#aaa" }}>
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: "0.75rem", padding: "0.3rem 0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;