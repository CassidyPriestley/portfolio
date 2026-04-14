import { motion } from "framer-motion";

const topWaveStars = [
  { id: "t1", x: 95, y: 165, size: 16, glow: true },
  { id: "t2", x: 190, y: 110, size: 10, glow: false },
  { id: "t3", x: 290, y: 150, size: 12, glow: false },
  { id: "t4", x: 390, y: 108, size: 10, glow: false },
  { id: "t5", x: 490, y: 165, size: 18, glow: true },
];

const bottomWaveStars = [
  { id: "b1", x: 95, y: 255, size: 14, glow: true },
  { id: "b2", x: 190, y: 200, size: 10, glow: false },
  { id: "b3", x: 290, y: 240, size: 12, glow: false },
  { id: "b4", x: 390, y: 198, size: 10, glow: false },
  { id: "b5", x: 490, y: 255, size: 16, glow: true },
];

const allStars = [...topWaveStars, ...bottomWaveStars];

export const AquariusGlyph = () => {
  return (
    <div className="relative min-h-[500px] overflow-hidden p-6">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="pointer-events-none absolute right-8 top-8 h-28 w-28 rounded-full bg-fuchsia-400/10 blur-3xl" />

      <div className="relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
          Water Bearer
        </p>
        <h2 className="mt-2 text-2xl font-medium text-white/95">
          Constellation Profile
        </h2>
      </div>

      <div className="pointer-events-none absolute inset-0 -translate-y-6">
        <div className="absolute left-1/2 top-[56%] h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/8 blur-3xl" />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 600 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter
              id="softGlow"
              x="-200%"
              y="-200%"
              width="400%"
              height="400%"
            >
              <feGaussianBlur stdDeviation="8" result="blur" />
            </filter>
            <filter
              id="strongGlow"
              x="-200%"
              y="-200%"
              width="400%"
              height="400%"
            >
              <feGaussianBlur stdDeviation="14" result="blur" />
            </filter>
          </defs>

          {/* TOP WAVE */}
          <line
            x1="95"
            y1="165"
            x2="190"
            y2="110"
            stroke="rgba(186,230,253,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="190"
            y1="110"
            x2="290"
            y2="150"
            stroke="rgba(186,230,253,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="290"
            y1="150"
            x2="390"
            y2="108"
            stroke="rgba(186,230,253,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="390"
            y1="108"
            x2="490"
            y2="165"
            stroke="rgba(186,230,253,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* BOTTOM WAVE */}
          <line
            x1="95"
            y1="255"
            x2="190"
            y2="200"
            stroke="rgba(186,230,253,0.38)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="190"
            y1="200"
            x2="290"
            y2="240"
            stroke="rgba(186,230,253,0.38)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="290"
            y1="240"
            x2="390"
            y2="198"
            stroke="rgba(186,230,253,0.38)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="390"
            y1="198"
            x2="490"
            y2="255"
            stroke="rgba(186,230,253,0.38)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* STARS */}
          {allStars.map((star) =>
            star.glow ? (
              <circle
                key={`${star.id}-glow`}
                cx={star.x}
                cy={star.y}
                r={star.size * 1.8}
                fill="rgba(103,232,249,0.22)"
                filter="url(#strongGlow)"
              />
            ) : (
              <circle
                key={`${star.id}-glow`}
                cx={star.x}
                cy={star.y}
                r={star.size}
                fill="rgba(255,255,255,0.14)"
                filter="url(#softGlow)"
              />
            ),
          )}

          {/* STAR CORES */}
          {allStars.map((star) => (
            <circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={star.size / 2}
              fill={star.glow ? "rgb(207 250 254)" : "rgba(255,255,255,0.88)"}
            />
          ))}
        </svg>
      </div>
      {/* BOTTOM FACT */}
      <div className="absolute bottom-6 left-6 z-10 max-w-[400px]">
        <p className="text-xs uppercase tracking-[0.26em] text-white/40">
          Constellation Signature
        </p>
        <p className="mt-2 text-sm leading-6 text-white/65">
          Aquarius is home to the Helix Nebula (NGC 7293), one of the closest
          planetary nebula to Earth at roughly 650 light-years away. Formed as a
          dying star sheds its outer layers into space, and often nicknamed the
          "Eye of God".
        </p>
      </div>
    </div>
  );
};
