import "./App.css";
import React from "react";
import Header from "./components/Header/Header";
import HeroSection from "./components/HeroSection/HeroSection";
import AboutSection from "./components/AboutSection/AboutSection";
import LeaderSection from "./components/LeaderSection/LeaderSection";
import SpotLight from "./components/SpotLight/SpotLight";
function App() {
  return (
    <>
      <div className="app_section">
        <Header />
        <HeroSection />
      </div>
      <SpotLight
        heading="Spotlight"
        paragraph={
          " Special Assistant on Wildlife Pir Musawar Khan visits Dargai,inspects land for establishment...."
        }
      />
      <AboutSection />
      <LeaderSection />
    </>
  );
}

export default App;
