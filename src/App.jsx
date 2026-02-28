import React from "react";
import HeroSection from "./components/HeroSection";
import "./index.css";

function App() {
  return (
    <div className="relative">
      <HeroSection />
      <section className="h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h2 className="text-4xl md:text-5xl font-light mb-6">The Future of Mobility</h2>
          <p className="text-gray-400 text-lg">Scroll back up to see the animation reverse</p>
        </div>
      </section>
      <section className="h-screen bg-gray-800 text-white flex items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Smooth & Responsive</h2>
          <p className="text-gray-400 text-lg">All animations use GPU-accelerated properties</p>
        </div>
      </section>
    </div>
  );
}

export default App;