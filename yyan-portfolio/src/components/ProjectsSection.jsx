import React from "react";
import { Link } from "react-router-dom";

import pythonImg from "../assets/python.png";
import meoworneverImg from "../assets/meowornever.png";
import cureImg from "../assets/cure.png";
import straycatImg from "../assets/straycat.png";
import studytrackerImg from "../assets/study.png";
import p5jsImg from "../assets/p5.js.png";
import imageclassificationImg from "../assets/imageclass.jpg";

const projects = [
  {
    id: "gingy-yarn",
    title: "Python Vending Machine",
    image: pythonImg,
    description: "A vending machine simulation built in Python.",
    tags: ["Python"],
    link: "https://github.com/Bath-Spa-Students/utility-app-YyanQF/blob/main/Final_Product%20Vending%20Machine.py"
  },
  {
    id: "meow",
    title: "Meow or Never",
    description: "Game",
    image: meoworneverImg,
    tags: ["Unity", "C#", "Game Development"],
    link: "https://yyanqf.itch.io/meow-or-never",
  },
{
  id: "quest-cure",
  title: "A Quest to Find Cure",
  description: "A visual novel.",
  image: cureImg,
  tags: ["Twine", "Storytelling", "Game Development" ],
  link: "https://yyanqf.itch.io/twine-story-the-quest-for-cure",
},
  {
    id: "stray-cat",
    title: "Stray Cat's Adventure",
    description: "8-bit Game",
    image: straycatImg,
    tags: ["8-bit", "Storytelling", "Game Development"],
    link: "https://yyanqf.itch.io/stray-cats-adventure",
  },
  {
    id: "study-tracker",
    title: "Study Tracker",
    description: "A MERN Stack application for tracking study sessions.",
    image: studytrackerImg,
    tags: ["Study Tracker", "MERN Stack", "Github Collaboration"],
    link: "https://github.com/YyanQF/study-tracker/blob/main/public/assets/icon.png",
  },
  {
    id: "p5.js-portfolio",
    title: "p5.js Portfolio",
    description: "A creative coding portfolio built with p5.js.",
    image: p5jsImg,
    tags: ["p5.js", "Creative Coding", "Web Development"],
    link: "https://github.com/YyanQF/YyanFlores-CreativeCodingP5.js-",
  }, {
    id: "image-classification",
    title: "Image Classification",
    description: "A machine learning project for classifying images.",
    image: imageclassificationImg,
    tags: ["Machine Learning", "Jupyter Notebook", "Data Science"],
    link: "https://github.com/YyanQF/ML_Image-Classification-Assessment",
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
      <span
        key={tag}
        style={{
          fontSize: "0.75rem",
          padding: "0.3rem 0.6rem",
          borderRadius: "6px",
          background: "rgba(255,255,255,0.05)"
        }}
      >
        {tag}
      </span>
    ))}
  </div>

  {project.link && (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      style={{
        display: "inline-block",
        marginTop: "1rem",
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        background: "#00ffc3",
        color: "#000",
        fontWeight: 600,
        textDecoration: "none",
      }}
    >
      Launch!
    </a>
  )}
</div>

          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;