import React from "react";

const navItems = ["Home", "About", "Tech", "Projects", "Contact"];

const Navbar = () => {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        background: "rgba(15,18,25,0.7)",
        backdropFilter: "blur(12px)",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: "1.5rem",
          background: "linear-gradient(135deg,#00ffc3,#00a7ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        YF.portfolio
      </div>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={(e) => {
              e.preventDefault();

              const el = document.getElementById(item.toLowerCase());
              if (el) {
                window.scrollTo({
                  top: el.offsetTop - 100,
                  behavior: "smooth",
                });
              }
            }}
            style={{
              color: "#aaa",
              transition: "color 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#00ffc3")}
            onMouseLeave={(e) => (e.target.style.color = "#aaa")}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;