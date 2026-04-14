"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Header } from "../layout/Header";
import { FaArrowLeftLong } from "react-icons/fa6";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const stack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind",
  "Framer Motion",
  "Node.js",
];

export const About = () => {
  return (
    <main className="relative min-h-[180vh] px-4 pb-24 pt-10 md:px-10">
      <Header
        eyebrow="Aquarius Observation File"
        title="Systems Designer"
        description="I build full-stack systems with a focus on clarity, interaction, and performance — creating experiences that feel cohesive from interface to architecture."
      />

      {/* HERO */}
      <section className="relative mx-auto mt-8 max-w-7xl lg:min-h-[50vh]">
        {/* DESKTOP VIEW */}
        <div className="hidden lg:block">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.2}
            className="absolute right-0 top-8 w-full max-w-[420px]"
          >
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/70">
                System Profile
              </p>

              <h2 className="mt-5 text-2xl font-semibold text-white">
                Building technical systems with structure, motion, and intent
              </h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Discipline</p>
                  <p className="mt-1 text-white">Full-Stack Development</p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Focus</p>
                  <p className="mt-1 text-white">Interactive Systems</p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Priority</p>
                  <p className="mt-1 text-white">Clarity & Performance</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-white/65">
                I approach development as a systems problem, where interface,
                interaction, and implementation all reinforce each other.
              </p>
            </div>
          </motion.div>
        </div>

        {/* MOBILE VIEW */}
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 lg:hidden">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.2}
            className="w-full"
          >
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/70">
                System Profile
              </p>

              <h2 className="mt-5 text-2xl font-semibold leading-tight text-white">
                Building technical systems with structure, motion, and intent
              </h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Discipline</p>
                  <p className="mt-1 text-white">Full-Stack Development</p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Focus</p>
                  <p className="mt-1 text-white">Interactive Systems</p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-white/40">Priority</p>
                  <p className="mt-1 text-white">Clarity & Performance</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-white/65">
                I approach development as a systems problem, where interface,
                interaction, and implementation all reinforce each other.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ACTIVE STACK — NO PANEL */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={fadeUp}
        custom={0.25}
        className="relative z-10 mx-auto mt-10 lg:mt-2 max-w-5xl"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
          Active Stack
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/projects">
            <button className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-white transition hover:bg-white/20 cursor-crosshair">
              View Projects
            </button>
          </Link>

          <Link href="/stack">
            <button className="rounded-full border border-white/10 px-6 py-3 text-white/70 transition hover:text-white cursor-crosshair">
              See My Stack
            </button>
          </Link>
        </div>
      </motion.section>

      {/* PLANETARY SIGNATURE — BOTTOM CLOSING NOTE*/}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={fadeUp}
        custom={0.35}
        className="relative z-10 mx-auto mt-28 max-w-3xl"
      >
        <div className="relative border-l border-white/10 pl-6">
          <div className="absolute left-[-4px] top-1 h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_14px_rgba(103,232,249,0.7)]" />

          <p className="text-[11px] uppercase tracking-[0.26em] text-white/40">
            Planetary Signature
          </p>

          <p className="mt-4 text-sm leading-8 text-white/65">
            Uranus rotates on an axial tilt of roughly 98°, causing it to spin
            nearly sideways relative to its orbit. This rare orientation
            produces decades-long seasons and challenges conventional planetary
            motion — often associated with innovation, unconventional thinking,
            and systems that operate outside expected patterns. In astronomical
            tradition, Uranus is also considered the modern ruler of Aquarius.
          </p>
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
      </motion.section>
    </main>
  );
};
