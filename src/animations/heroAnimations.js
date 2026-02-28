import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const runInitialLoadAnimation = (elements) => {
  const { headline, subheading, statsContainer, visual } = elements;
  
  if (!headline || !subheading || !statsContainer || !visual) return;

  gsap.set([...headline.children, subheading, ...statsContainer.children, visual], {
    opacity: 0,
    y: 40
  });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(headline.children, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.03,
    ease: "back.out(1.4)"
  })
  .to(subheading, {
    opacity: 1,
    y: 0,
    duration: 0.8
  }, "-=0.2")
  .to(statsContainer.children, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15
  }, "-=0.3")
  .to(visual, {
    opacity: 1,
    y: 0,
    duration: 1.2
  }, "-=0.5");

  return tl;
};

export const createScrollAnimation = (elements, section) => {
  const { visual, gradientOverlay, headline, subheading, statsContainer } = elements;

  if (!visual || !gradientOverlay || !headline || !subheading || !statsContainer || !section) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 1.5,
      invalidateOnRefresh: true
    }
  });

  tl.fromTo(visual,
    { x: "0%", scale: 1, rotation: 0 },
    { x: "60%", scale: 0.5, rotation: 8, duration: 1, ease: "none" },
    0
  );

  tl.fromTo(gradientOverlay,
    { background: "linear-gradient(180deg, rgba(249,250,251,1) 0%, rgba(243,244,246,1) 100%)" },
    { background: "linear-gradient(180deg, rgba(17,24,39,1) 0%, rgba(31,41,55,1) 100%)", duration: 1, ease: "none" },
    0
  );

  tl.fromTo(headline,
    { color: "#111827" },
    { color: "#F9FAFB", duration: 1, ease: "none" },
    0
  );

  tl.fromTo(subheading,
    { color: "#4B5563" },
    { color: "#D1D5DB", duration: 1, ease: "none" },
    0
  );

  tl.fromTo(statsContainer.children,
    { color: "#111827", backgroundColor: "rgba(255,255,255,0.4)", borderColor: "rgba(255,255,255,0.5)" },
    { color: "#F9FAFB", backgroundColor: "rgba(0,0,0,0.3)", borderColor: "rgba(255,255,255,0.1)", duration: 1, ease: "none" },
    0
  );

  return tl;
};

export const killAllAnimations = (timelines) => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  if (timelines) {
    Object.values(timelines).forEach(timeline => {
      if (timeline?.kill) timeline.kill();
    });
  }
};