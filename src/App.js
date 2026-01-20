import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import Heatmap from "./components/Heatmap";
import ContactSection from "./components/ContactSection";
import AddLearningModal from "./components/AddLearningModal";

import "./App.css";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const handleAdded = () => {
    setRefreshKey(prev => prev + 1);
    setShowModal(false);
  };

  return (
    <>
      <Navbar onAddClick={() => setShowModal(true)} />

      <HeroSection />

      <AboutSection />

      <div className="container mt-5">
        <Heatmap refreshKey={refreshKey} />
      </div>

      <ContactSection />

      {showModal && (
        <AddLearningModal
          onClose={() => setShowModal(false)}
          onAdded={handleAdded}
        />
      )}
    </>
  );
}

export default App;
