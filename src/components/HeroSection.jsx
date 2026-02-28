import React, { useRef, useEffect } from "react";
import { 
  runInitialLoadAnimation, 
  createScrollAnimation, 
  killAllAnimations 
} from "../animations/heroAnimations";

const HeroSection = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadingRef = useRef(null);
  const statsRef = useRef(null);
  const visualRef = useRef(null);
  const gradientOverlayRef = useRef(null);

  const statistics = [
    { id: 1, value: "58%", label: "Increase in pick up point use" },
    { id: 2, value: "23%", label: "Decrease in customer phone calls" },
    { id: 3, value: "27%", label: "Increase in pick up point use" },
    { id: 4, value: "40%", label: "Decrease in customer phone calls" }
  ];

  useEffect(() => {
    const elements = {
      headline: headlineRef.current,
      subheading: subheadingRef.current,
      statsContainer: statsRef.current,
      visual: visualRef.current,
      gradientOverlay: gradientOverlayRef.current,
    };

    const section = sectionRef.current;

    if (!section || !elements.headline || !elements.subheading || 
        !elements.statsContainer || !elements.visual || !elements.gradientOverlay) {
      return;
    }

    const entranceTl = runInitialLoadAnimation(elements);
    const scrollTl = createScrollAnimation(elements, section);

    return () => {
      killAllAnimations({ entranceTl, scrollTl });
    };
  }, []);

  const headlineText = "W E L C O M E   I T Z F I Z Z";
  const headlineChars = headlineText.split("");

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      <div
        ref={gradientOverlayRef}
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(249,250,251,1) 0%, rgba(243,244,246,1) 100%)"
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <h1 ref={headlineRef} className="text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.2em] md:tracking-[0.25em] text-center mb-4">
          {headlineChars.map((char, index) => (
            <span
              key={index}
              className="inline-block"
              style={{ minWidth: char === " " ? "0.5em" : "auto" }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <p ref={subheadingRef} className="text-sm md:text-base lg:text-lg text-gray-600 tracking-wider mb-10 md:mb-14 font-light">
          Experience the future of mobility
        </p>

        <div ref={statsRef} className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-4xl">
          {statistics.map((stat) => (
            <div
              key={stat.id}
              className="text-center min-w-[140px] md:min-w-[180px] bg-white/40 backdrop-blur-sm p-4 md:p-5 rounded-2xl shadow-lg border border-white/50"
            >
              <div className="text-3xl md:text-4xl font-semibold">{stat.value}</div>
              <div className="text-xs md:text-sm uppercase tracking-wider mt-1 leading-relaxed">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div ref={visualRef} className="absolute bottom-[20%] left-[5%] w-40 md:w-56 lg:w-72 z-20 transform-gpu">
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-400 z-30">
        <span className="block mb-1">SCROLL</span>
        <span className="block text-lg animate-bounce">↓</span>
      </div>
    </section>
  );
};

export default HeroSection;