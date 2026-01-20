import React from "react";
import contactBg from "../assets/virat_kohli.jpg";

function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "120px 0 80px",
        backgroundImage: `url(${contactBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          // background:
            // "linear-gradient(rgba(193, 201, 198, 0.85), rgba(3, 4, 5, 0.85))"
        }}
      />

      {/* Content */}
      <div className="container position-relative text-center text-light">
        <h3 className="fw-bold mb-3">Contact</h3>

        <p className="mb-4" style={{ color: "#c9d1d9" }}>
          Built for discipline. Maintained with consistency.
        </p>

        {/* Contact Details */}
        <div className="mb-4">
          <p className="mb-1">
            <strong>Email:</strong>{" "}
            <a
              href="mailto:devanshuasm750@gmail.com"
              style={{ color: "#58a6ff", textDecoration: "none" }}
            >
              devanshuasm750@gmail.com
            </a>
          </p>

          <p className="mb-1">
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/DEVANSHUMARKAM"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#58a6ff", textDecoration: "none" }}
            >
              github.com/DEVANSHUMARKAM
            </a>
          </p>

          <p className="mb-1">
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://linkedin.com/in/devanshumarkam"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#58a6ff", textDecoration: "none" }}
            >
              linkedin.com/in/devanshumarkam
            </a>
          </p>
        </div>

        {/* Divider */}
        <hr
          style={{
            width: "60px",
            margin: "30px auto",
            borderColor: "#30363d"
          }}
        />

        {/* Copyright */}
        <p
          style={{
            fontSize: "0.85rem",
            color: "#8b949e"
          }}
        >
          © {new Date().getFullYear()} Devanshu Markam · Consistency Tracker
          <br />
          All rights reserved.
        </p>
      </div>
    </section>
  );
}

export default ContactSection;
