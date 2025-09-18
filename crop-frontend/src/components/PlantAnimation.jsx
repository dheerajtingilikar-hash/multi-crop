import React, { useEffect, useRef } from "react";
import anime from "animejs";

export default function PlantAnimation() {
  const plantRef = useRef(null);

  useEffect(() => {
    anime({
      targets: plantRef.current,
      rotate: [
        { value: -2, duration: 2000 },
        { value: 2, duration: 2000 },
      ],
      easing: "easeInOutSine",
      direction: "alternate",
      loop: true,
    });
  }, []);

  return (
    <div className="flex justify-center items-center">
      {/* 🌿 Simple animated plant (SVG) */}
      <svg
        ref={plantRef}
        xmlns="http://www.w3.org/2000/svg"
        width="200"
        height="300"
        viewBox="0 0 200 300"
        className="origin-bottom"
      >
        {/* stem */}
        <rect x="95" y="100" width="10" height="150" fill="#16a34a" rx="5" />

        {/* leaves */}
        <ellipse cx="100" cy="120" rx="40" ry="20" fill="#22c55e" />
        <ellipse cx="70" cy="180" rx="35" ry="18" fill="#4ade80" />
        <ellipse cx="130" cy="180" rx="35" ry="18" fill="#4ade80" />

        {/* flower top */}
        <circle cx="100" cy="80" r="25" fill="#86efac" />
      </svg>
    </div>
  );
}
