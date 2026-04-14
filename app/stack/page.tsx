"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeftLong } from "react-icons/fa6";
import Link from "next/link";

import {
  featuredStack,
  orbitCategories,
  orbitTheme,
} from "../../data/techStack";
import { Header } from "@/components";

export default function TechStackPage() {
  const [activeCategory, setActiveCategory] = useState(orbitCategories[0]);

  const activeTheme = orbitTheme[activeCategory.id as keyof typeof orbitTheme];

  return (
    <main className="relative min-h-screen px-6 py-6 overflow-hidden text-white">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-[18%] h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-[10%] top-[28%] h-[240px] w-[240px] rounded-full bg-fuchsia-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute left-[8%] bottom-[10%] h-[220px] w-[220px] rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-10">
        {/* HEADING */}
        <Header eyebrow="Aquarius System Matrix" title="My Development Orbit" />

        {/* ORBIT + DESCRIPTION */}
        <section className="mt-14">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            {/* TEXT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="w-full max-w-xl text-center lg:text-left"
            >
              <motion.p
                key={activeCategory.id}
                initial={{ opacity: 0.6, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`text-xs uppercase tracking-[0.28em] ${activeTheme.text}`}
              >
                System Overview
              </motion.p>

              <p className="mt-4 text-base leading-8 text-white/75 md:text-lg">
                The technologies I use to build immersive frontends, scalable
                backend systems, and interactive digital experiences. Each orbit
                represents a different area of my workflow, from interface
                design to architecture, testing, data, and motion.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                {activeCategory.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* ORBIT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex w-full justify-center"
            >
              <div className="relative h-[360px] w-[360px] sm:h-[500px] sm:w-[500px]">
                {/* ORBIT RINGS */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-[450px] sm:w-[450px]" />

                {/* INNER RING */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 30,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20 sm:h-[380px] sm:w-[380px]" />
                </motion.div>

                {/* CORE */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                  }}
                  className={`absolute left-1/2 top-1/2 z-20 flex h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border ${activeTheme.border} bg-white/10 text-center backdrop-blur-md shadow-[0_0_35px_rgba(34,211,238,0.15)] sm:h-[120px] sm:w-[120px]`}
                >
                  <p
                    className={`text-[10px] uppercase tracking-[0.25em] sm:text-xs ${activeTheme.text}`}
                  >
                    Core
                  </p>
                  <p className="text-base font-semibold sm:text-lg">Stack</p>
                </motion.div>

                {/* LINE CONNECTIONS */}
                <svg className="pointer-events-none absolute inset-0 h-full w-full">
                  {orbitCategories.map((category) => (
                    <line
                      key={category.id}
                      x1="50%"
                      y1="50%"
                      x2={category.position.x}
                      y2={category.position.y}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  ))}
                </svg>

                {/* ORBIT NODES */}
                {orbitCategories.map((category, index) => {
                  const isActive = activeCategory.id === category.id;

                  return (
                    <motion.button
                      key={category.id}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.08, duration: 0.45 }}
                      onClick={() => setActiveCategory(category)}
                      className={[
                        "absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-xs backdrop-blur-md transition duration-300 sm:px-5 sm:py-2.5 sm:text-sm cursor-crosshair",
                        isActive
                          ? `z-30 border text-white shadow-[0_0_30px_rgba(255,255,255,0.08)] ${activeTheme.border} ${activeTheme.bg}`
                          : "border border-white/15 bg-white/10 text-white/80 hover:scale-105 hover:border-cyan-300/30 hover:bg-white/20 hover:text-white",
                      ].join(" ")}
                      style={{
                        left: category.position.x,
                        top: category.position.y,
                      }}
                    >
                      <span className="relative z-10">{category.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* BOTTOM HALF */}
        {/* SYSTEMS DECK */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.section
              key={activeCategory.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className={`mx-auto max-w-6xl rounded-[32px] border bg-white/5 p-6 backdrop-blur-xl md:p-8 ${activeTheme.panelBorder}`}
            >
              <div className="grid gap-8 lg:grid-cols-[1.1fr_1.6fr]">
                {/* LEFT: READOUT */}
                <div className="space-y-6">
                  <div>
                    <motion.p
                      key={`${activeCategory.id}-label`}
                      initial={{ opacity: 0.6, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`text-xs uppercase tracking-[0.28em] ${activeTheme.text}`}
                    >
                      Systems Deck
                    </motion.p>

                    <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                      {activeCategory.label}
                    </h2>

                    <p className="mt-3 max-w-md text-sm leading-7 text-white/65 md:text-base">
                      A focused view of the technologies and tools I use in this
                      orbit, organized like a live system readout.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="uppercase tracking-[0.2em] text-white/40">
                          Status
                        </span>
                        <span className={`${activeTheme.text}`}>Active</span>
                      </div>

                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="uppercase tracking-[0.2em] text-white/40">
                          Payload
                        </span>
                        <span className="text-white">
                          {activeCategory.items.length} systems
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="uppercase tracking-[0.2em] text-white/40">
                          Primary Orbit
                        </span>
                        <span className="text-white">
                          {activeCategory.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT: TOOLS */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/45">
                      Tools in Orbit
                    </p>
                    <p className="text-xs text-white/35">
                      {activeCategory.items.length} linked
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {activeCategory.items.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80 transition hover:bg-white/10"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <p className="mb-4 text-xs uppercase tracking-[0.24em] text-white/45">
                      Featured Across the Stack
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {featuredStack.map((tool, index) => (
                        <motion.div
                          key={tool}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.1 + index * 0.05,
                            duration: 0.35,
                          }}
                          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium text-white/85 transition hover:border-white/20 hover:bg-white/10"
                        >
                          {tool}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        </div>

        {/* FOOTER */}
        <div className="mt-10 flex justify-end">
          <Link
            href="/"
            className="px-5 flex items-center gap-2 mb-3 text-xs uppercase tracking-[0.35em] text-cyan-200/80 sm:text-sm cursor-crosshair"
          >
            <FaArrowLeftLong /> Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
