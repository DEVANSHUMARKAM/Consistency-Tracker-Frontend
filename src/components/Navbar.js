import React from "react";

function Navbar({ onAddLearning }) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ background: "#0d1117" }}>
            <div className="container">
                <a className="navbar-brand fw-bold" href="#home">
                    Consistency Tracker
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item">
                            <a className="nav-link" href="#home">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#about">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#dashboard">Dashboard</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#contact">Contact</a>
                        </li>

                        <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                            <button className="btn btn-success" onClick={onAddLearning}>
                                Add Learning
                            </button>

                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
