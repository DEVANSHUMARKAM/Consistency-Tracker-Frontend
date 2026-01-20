import React, { useState } from "react";
import inspiration from "../assets/inspiration.png";

function HeroSection() {
    // const [darkMode, setDarkMode] = useState(false);
    const [lightMode, setLightMode] = useState(true);

    // const backgroundStyle = darkMode
    //     ? "linear-gradient(135deg, #0d1117 0%, #161b22 100%)"
    //     : "linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)";

    // const textColor = darkMode ? "#e6edf3" : "#0d1117";
    // const subTextColor = darkMode ? "#c9d1d9" : "#444";

const backgroundStyle = lightMode
        ? "linear-gradient(135deg, #0d1117 0%, #161b22 100%)"
        : "linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)";

    const textColor = lightMode ? "#e6edf3" : "#0d1117";
    const subTextColor = lightMode ? "#c9d1d9" : "#444";

    return (
        <section
            id="home"
            style={{
                position: "relative",
                minHeight: "100vh",
                background: backgroundStyle,
                color: textColor,
                overflow: "hidden"
            }}
            className="d-flex align-items-center"
        >
            {/* Theme Toggle */}
            {/* <div style={{ position: "absolute", top: 90, right: 30, zIndex: 5 }}>
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
            </div> */}

            <div style={{ position: "absolute", top: 130, right: 30, zIndex: 5 }}>
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setLightMode(!lightMode)}
                >
                    {lightMode ? "Default Mode" : "Lighten Up"}
                </button>
            </div>

            <div className="container">
                <div className="row align-items-center">
                    {/* TEXT */}
                    <div
                        className="col-12 col-lg-6 text-center text-lg-start"
                        style={{ zIndex: 2 }}
                    >
                        <h1 className="fw-bold display-4">Consistency Tracker</h1>

                        <p className="lead mt-3" style={{ color: subTextColor }}>
                            Daily proof of work for GATE 2027
                        </p>

                        <blockquote
                            className="mt-4"
                            style={{
                                fontSize: "1.1rem",
                                fontWeight: 500,
                                maxWidth: "420px",
                                color: textColor
                            }}
                        >
                            “You are in danger of living a comfortable life.”
                        </blockquote>
                    </div>

                    {/* IMAGE */}
                    <div className="col-12 col-lg-6 position-relative d-none d-lg-block">
                        <img
                            src={inspiration}
                            alt="Inspiration outline"
                            style={{
                                position: "absolute",
                                bottom: "-460px",
                                right: "-40px",
                                maxHeight: "75vh",
                                opacity: 0.25,
                                filter: "grayscale(100%) contrast(200%) brightness(80%)",
                                zIndex: 1,
                                pointerEvents: "none"
                            }}
                        />

                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
