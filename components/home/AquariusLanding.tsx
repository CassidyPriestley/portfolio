"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  NavStar,
  navStars,
  projectStarPositions,
  constellationConnections,
} from "@/data/aquariusConstellation";
import { projectItems } from "@/data/projects";
import { Header } from "../layout/Header";

const projectStars = projectStarPositions.map((star) => {
  const project = projectItems.find((item) => item.id === star.projectId);

  return {
    ...star,
    name: project?.name ?? "Project",
    href: project?.liveDemo ?? project?.github ?? "/projects",
  };
});

const allStars = [...navStars, ...projectStars];

function getStarById(id: string) {
  return allStars.find((star) => star.id === id);
}

function getLabelPositionClasses(position?: NavStar["labelPosition"]) {
  switch (position) {
    case "top":
      return "bottom-full left-1/2 mb-2 -translate-x-1/2";
    case "bottom":
      return "top-full left-1/2 mt-2 -translate-x-1/2";
    case "left":
      return "right-full top-1/2 mr-2 -translate-y-1/2";
    case "right":
      return "left-full top-1/2 ml-2 -translate-y-1/2";
    case "top-left":
      return "bottom-full right-full mb-2 mr-2";
    case "top-right":
      return "bottom-full left-full mb-2 ml-2";
    case "bottom-left":
      return "top-full right-full mt-2 mr-2";
    case "bottom-right":
      return "top-full left-full mt-2 ml-2";
    default:
      return "bottom-full left-1/2 mb-2 -translate-x-1/2";
  }
}

export default function AquariusLanding() {
  const [activeProjectStarId, setActiveProjectStarId] = useState<string | null>(
    null,
  );

  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-10">
        <Header
          eyebrow="Aquarius Constellation"
          title="Navigate my portfolio through the stars"
        />

        <div className="relative flex-1">
          {/* CONSTELLATION AREA */}
          <div className="relative mx-auto w-full max-w-6xl min-h-[640px] sm:min-h-[620px]">
            <div className="relative aspect-[4/3] min-h-[640px] w-full sm:aspect-[16/10] sm:min-h-[620px]">
              <div className="absolute inset-0 mx-auto h-full w-full">
                {/* SVG CONSTELLATION LINES */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  {constellationConnections.map(([fromId, toId]) => {
                    const from = getStarById(fromId);
                    const to = getStarById(toId);

                    if (!from || !to) return null;

                    const isActiveLine =
                      activeProjectStarId !== null &&
                      (fromId === activeProjectStarId ||
                        toId === activeProjectStarId);

                    return (
                      <motion.line
                        key={`${fromId}-${toId}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={
                          isActiveLine
                            ? "rgba(220,245,255,0.95)"
                            : "rgba(186,230,253,0.5)"
                        }
                        strokeWidth={isActiveLine ? "0.38" : "0.25"}
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: 1,
                          opacity: isActiveLine ? 1 : 0.9,
                        }}
                        transition={{ duration: 1.4, ease: "easeOut" }}
                      />
                    );
                  })}
                </svg>

                {/* MAIN NAV STARS */}
                {navStars.map((star) => (
                  <motion.div
                    key={star.id}
                    className="absolute"
                    style={{ left: `${star.x}%`, top: `${star.y}%` }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                  >
                    {star.label === "Resume" ? (
                      <a
                        href={star.href}
                        download="Cassidy_Priestley_Resume.pdf"
                        className="group absolute -translate-x-1/2 -translate-y-1/2"
                        aria-label={`${star.label} - ${star.name}`}
                      >
                        <motion.div
                          className="relative flex items-center justify-center"
                          animate={{
                            scale: [1, 1.08, 1],
                            opacity: [0.85, 1, 0.85],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: star.glowDelay ?? 0,
                            ease: "easeInOut",
                          }}
                        >
                          <div
                            className="rounded-full bg-cyan-100 shadow-[0_0_12px_rgba(255,255,255,0.95),0_0_30px_rgba(34,211,238,0.7),0_0_60px_rgba(59,130,246,0.35)] transition-transform duration-300 group-hover:scale-125"
                            style={{
                              width: `${star.size}px`,
                              height: `${star.size}px`,
                            }}
                          />
                          <div className="absolute h-10 w-10 rounded-full bg-cyan-300/20 blur-xl group-hover:bg-cyan-200/30" />
                        </motion.div>

                        <motion.div
                          className={`absolute ${getLabelPositionClasses(star.labelPosition)} rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-cyan-100/90 backdrop-blur sm:px-3 sm:text-[10px] md:text-xs`}
                          whileHover={{ y: -2 }}
                        >
                          {star.label}
                        </motion.div>
                      </a>
                    ) : (
                      <Link
                        href={star.href}
                        className="group absolute -translate-x-1/2 -translate-y-1/2"
                        aria-label={`${star.label} - ${star.name}`}
                      >
                        <motion.div
                          className="relative flex items-center justify-center"
                          animate={{
                            scale: [1, 1.08, 1],
                            opacity: [0.85, 1, 0.85],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: star.glowDelay ?? 0,
                            ease: "easeInOut",
                          }}
                        >
                          <div
                            className="rounded-full bg-cyan-100 shadow-[0_0_12px_rgba(255,255,255,0.95),0_0_30px_rgba(34,211,238,0.7),0_0_60px_rgba(59,130,246,0.35)] transition-transform duration-300 group-hover:scale-125"
                            style={{
                              width: `${star.size}px`,
                              height: `${star.size}px`,
                            }}
                          />
                          <div className="absolute h-10 w-10 rounded-full bg-cyan-300/20 blur-xl group-hover:bg-cyan-200/30" />
                        </motion.div>

                        <motion.div
                          className={`absolute ${getLabelPositionClasses(star.labelPosition)} rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-cyan-100/90 backdrop-blur sm:px-3 sm:text-[10px] md:text-xs`}
                          whileHover={{ y: -2 }}
                        >
                          {star.label}
                        </motion.div>
                      </Link>
                    )}
                  </motion.div>
                ))}

                {/* PROJECT STARS */}
                {projectStars.map((star) => (
                  <motion.div
                    key={star.id}
                    className="absolute"
                    style={{ left: `${star.x}%`, top: `${star.y}%` }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: star.delay ?? 0 }}
                    onHoverStart={() => setActiveProjectStarId(star.id)}
                    onHoverEnd={() => setActiveProjectStarId(null)}
                  >
                    <Link
                      href={star.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group absolute -translate-x-1/2 -translate-y-1/2"
                      aria-label={star.name}
                    >
                      <motion.div
                        className="relative"
                        animate={{
                          opacity: [0.35, 1, 0.45],
                          scale: [1, 1.15, 1],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: star.delay ?? 0,
                          ease: "easeInOut",
                        }}
                      >
                        <div
                          className="rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8),0_0_18px_rgba(147,197,253,0.45)] transition-transform duration-300 group-hover:scale-150"
                          style={{
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                          }}
                        />
                      </motion.div>

                      <div className="absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap px-3 py-3 text-[9px] text-white/80 group-hover:block sm:mt-2 sm:px-2.5 sm:text-[10px] md:text-xs">
                        {star.name}
                      </div>
                    </Link>
                  </motion.div>
                ))}

                {/* DESKTOP INTRO PANEL */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="absolute bottom-[-10] left-1/2 hidden w-[92%] max-w-[620px] -translate-x-1/2 rounded-2xl border border-white/10 px-6 py-4 text-center text-sm leading-6 text-white/70 backdrop-blur-md lg:block"
                >
                  <span className="text-[15px] uppercase tracking-[0.26em] text-white/40">
                    Welcome to my constellation
                  </span>

                  <p className="mx-auto mt-2 max-w-prose">
                    You’re drifting through Aquarius, the Water Bearer, one of
                    the oldest mapped regions of the night sky. Here, each star
                    represents a system in motion, connected but distinct. In
                    May, the Eta Aquariids meteor shower cuts through this
                    space—fast, luminous, and fleeting—like ideas taking shape
                    and moving on. Explore the brightest stars to navigate the
                    core. Let the smaller ones pull you off course.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* MOBILE INTRO PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mx-auto mt-[-42] w-full max-w-3xl rounded-2xl border border-white/10 px-4 py-4 text-center text-sm leading-7 text-white/70 backdrop-blur-md lg:hidden"
          >
            <span className="text-[15px] uppercase tracking-[0.26em] text-white/40">
              Welcome to my constellation.
            </span>

            <p className="mx-auto mt-3 max-w-prose">
              You’re drifting through Aquarius, the Water Bearer, one of the
              oldest mapped regions of the night sky. Here, each star represents
              a system in motion, connected but distinct. In May, the Eta
              Aquariids meteor shower cuts through this space—fast, luminous,
              and fleeting—like ideas taking shape and moving on. Explore the
              brightest stars to navigate the core. Let the smaller ones pull
              you off course.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
