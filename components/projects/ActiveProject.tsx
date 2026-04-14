import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";

type ActiveProjectProps = {
  activeProject: ProjectItem;
};

export const ActiveProject = ({ activeProject }: ActiveProjectProps) => {
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_25%,transparent_75%,rgba(255,255,255,0.03))]" />
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                  Active Observation
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                  {activeProject.name}
                </h2>
              </div>

              <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-cyan-100/80">
                {activeProject.type}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-[140px_1fr]">
              <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                Launch Window
              </p>
              <p className="text-sm text-white/75">{activeProject.date}</p>

              <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                Overview
              </p>
              <p className="text-sm leading-7 text-white/78">
                {activeProject.description}
              </p>

              <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {activeProject.liveDemo && (
                <Link
                  href={activeProject.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-cyan-300/30 bg-cyan-300/15 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
                >
                  View Live Demo
                </Link>
              )}

              {activeProject.github && (
                <Link
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
                >
                  View GitHub
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
