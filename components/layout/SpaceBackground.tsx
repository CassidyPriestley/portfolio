"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type BackgroundStar = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

export const SpaceBackground = () => {
  const [stars, setStars] = useState<BackgroundStar[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3,
    }));

    setStars(generatedStars);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_28%),radial-gradient(circle_at_20%_30%,_rgba(147,51,234,0.16),_transparent_30%),radial-gradient(circle_at_80%_70%,_rgba(59,130,246,0.14),_transparent_28%),linear-gradient(to_bottom,_#020617,_#030712,_#000000)]" />

      {/* nebula blobs */}
      <motion.div
        className="absolute left-[10%] top-[18%] h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl md:h-64 md:w-64"
        animate={{ x: [0, 20, -10, 0], y: [0, -10, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[8%] top-[10%] h-44 w-44 rounded-full bg-fuchsia-500/10 blur-3xl md:h-72 md:w-72"
        animate={{ x: [0, -20, 10, 0], y: [0, 20, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[12%] left-[35%] h-52 w-52 rounded-full bg-blue-500/10 blur-3xl md:h-80 md:w-80"
        animate={{ x: [0, 15, -15, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* twinkling stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size * 0.85}px`,
              height: `${star.size * 0.85}px`,
            }}
            animate={{
              opacity: [0.25, 1, 0.35],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
};
