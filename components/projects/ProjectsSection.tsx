"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projectItems } from "@/data/projects";
import { AquariusGlyph } from "./AquariusGlyph";
import { ProjectsTimeline } from "./ProjectsTimeline";
import { ActiveProject } from "./ActiveProject";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Header } from "../layout/Header";

export default function ProjectsSection() {
  const sortedProjects = useMemo(() => {
    return [...projectItems].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, []);

  const [activeId, setActiveId] = useState(sortedProjects[0]?.id ?? "");

  const activeProject =
    sortedProjects.find((project) => project.id === activeId) ??
    sortedProjects[0];

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10 text-white">
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* HEADING */}
        <Header
          eyebrow="Aquarius System Mapping"
          title="Project Orbit"
          description="A flowing archive of systems, interfaces, and experiments across
            full-stack, 3D, and AI-focused experiences."
          chips={[
            `${projectItems.length} Signals Logged`,
            "Multi-System Architectures",
            "Interactive Observation Systems",
          ]}
          className="mb-14"
        />
        <section className="grid gap-8 lg:grid-cols-[minmax(680px,760px)_minmax(320px,380px)] lg:justify-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            <AquariusGlyph />
            <ActiveProject activeProject={activeProject} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className=""
          >
            <ProjectsTimeline
              sortedProjects={sortedProjects}
              activeProject={activeProject}
              setActiveId={setActiveId}
            />
          </motion.div>
        </section>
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
