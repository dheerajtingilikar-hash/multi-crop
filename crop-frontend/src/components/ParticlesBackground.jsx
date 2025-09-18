import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const initParticles = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={initParticles}
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 50 },
          size: { value: 3 },
          move: { speed: 1 },
          opacity: { value: 0.5 },
          color: { value: "#22c55e" },
          links: { enable: true, color: "#22c55e", opacity: 0.3 },
        },
      }}
      className="absolute inset-0 -z-10"
    />
  );
};

export default ParticlesBackground;
