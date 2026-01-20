import React from "react";
import aboutBg from "../assets/brian_cox.webp";

function AboutSection() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        padding: "120px 0",
        backgroundImage: `url(${aboutBg})`,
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
          background:
            "linear-gradient(rgba(13,17,23,0.75), rgba(13,17,23,0.75))"
        }}
      />

      {/* Content */}
      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center text-light">
            <h2 className="fw-bold mb-4">The Source Code of Consistency</h2>

            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: 1.8,
                color: "#e6edf3"
              }}
            >
              "Motivation is crap. Motivation comes and goes. When you’re driven, whatever is in front of you will get destroyed."
              <br /><br />
              "You have to build calluses on your brain just like how you build calluses on your hands. Judge yourself, but don't beat yourself up."<br /><br />
              "I don't believe in motivation. I believe in discipline. If I have to train, I train. It doesn't matter how I feel."<br /><br />
              "Self-belief and hard work will always earn you success. But to keep that success, you need consistency."<br /><br />
              "Meaning is a property of the universe that is constructed by conscious minds... We are the cosmos made conscious."<br /><br />
              "The universe is governed by laws that are immutable. You cannot cheat physics."<br /><br />
              "Improvise, Adapt, Overcome."<br /><br />
              "The line between life and death is determined by what we are willing to do."<br /><br />
              "Be realistic: Plan for a miracle."<br /><br />
              "If you love a flower, don’t pick it. If you pick it, it dies... Love is not about possession. Love is about appreciation."<br /><br />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
