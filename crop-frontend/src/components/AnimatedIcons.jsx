import React, { useEffect } from "react";
import anime from "animejs/lib/anime.es";

export default function AnimatedIcons() {
  useEffect(() => {
    anime({
      targets: ".icon",
      translateY: [
        { value: -20, duration: 500 },
        { value: 0, duration: 800 }
      ],
      opacity: [0, 1],
      delay: anime.stagger(200),
      loop: true,
      easing: "easeInOutSine"
    });
  }, []);

  return (
    <div className="flex gap-4 p-6">
      <div className="icon w-12 h-12 bg-green-400 rounded-full" />
      <div className="icon w-12 h-12 bg-blue-400 rounded-full" />
      <div className="icon w-12 h-12 bg-yellow-400 rounded-full" />
    </div>
  );
}
