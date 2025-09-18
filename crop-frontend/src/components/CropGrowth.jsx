import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CropGrowth() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".growth-stage",
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          stagger: 1.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="h-[200vh] flex flex-col items-center justify-center space-y-32"
    >
      {/* Stage 1 - Seed */}
      <div className="growth-stage text-6xl">🌰</div>

      {/* Stage 2 - Sprout */}
      <div className="growth-stage text-7xl">🌱</div>

      {/* Stage 3 - Plant */}
      <div className="growth-stage text-8xl">🌿</div>
    </section>
  );
}
