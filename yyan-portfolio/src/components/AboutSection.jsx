const AboutSection = () => {
  return (
    <section id="about" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
      <p style={{ color: "#00ffc3", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 700 }}>About Me</p>
      <h2 style={{ fontSize: "3rem", margin: "1rem 0" }}>
        Where <span className="text-gradient-accent">Creativity</span> Meets Code
      </h2>
      <p style={{ color: "#aaa", fontSize: "1.1rem", lineHeight: 1.7 }}>
        I'm a Creative Computing student passionate about blending art and technology. From game developing to web development, I thrive at the intersection of design and development. I want to craft interactive pieces that feel alive and enjoyable.
      </p>
    </section>
  );
};

export default AboutSection;