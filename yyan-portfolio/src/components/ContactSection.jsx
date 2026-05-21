import React from "react";

const ContactPage = () => {
    return (
    <section
        id="contact"
        style={{
        maxWidth: "900px",
        margin: "0 auto",
        textAlign: "center",
        }}
    >
        <p
        style={{
            color: "#00ffc3",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            fontWeight: 700,
        }}
        >
        Contact
        </p>

        <h2 style={{ fontSize: "3rem", margin: "1rem 0" }}>
        Get in <span className="text-gradient-accent">Touch</span>
        </h2>

        <p style={{ color: "#aaa", maxWidth: "600px", margin: "0 auto 2rem" }}>
        Have a project idea, collaboration, or just want to say hi? Feel free to reach out.
        </p>

        <div
        className="glass-card"
        style={{
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            maxWidth: "500px",
            margin: "0 auto",
        }}
        >
        <input
            type="text"
            placeholder="Your Name"
            style={inputStyle}
        />

        <input
            type="email"
            placeholder="Your Email"
            style={inputStyle}
        />

        <textarea
            placeholder="Your Message"
            rows="5"
            style={{ ...inputStyle, resize: "none" }}
        />

        <button className="button">
            Send Message
        </button>
        </div>
    </section>
    );
};

const inputStyle = {
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "#eaeaea",
    outline: "none",
    fontFamily: "inherit",
};

export default ContactPage;