import { motion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";

type ProjectsTimelineProps = {
  sortedProjects: ProjectItem[];
  activeProject: ProjectItem;
  setActiveId: (id: string) => void;
};

function formatProjectIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function WaterBearerMark() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative h-16 w-16 shrink-0 rounded-full border border-cyan-300/20 bg-cyan-300/10"
    >
      <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/30" />
      <div className="absolute left-1/2 top-2 h-5 w-px -translate-x-1/2 bg-cyan-200/40" />
      <div className="absolute bottom-2 left-1/2 h-5 w-px -translate-x-1/2 bg-cyan-200/40" />
      <div className="absolute left-2 top-1/2 h-px w-5 -translate-y-1/2 bg-cyan-200/40" />
      <div className="absolute right-2 top-1/2 h-px w-5 -translate-y-1/2 bg-cyan-200/40" />
    </motion.div>
  );
}

export const ProjectsTimeline = ({
  sortedProjects,
  activeProject,
  setActiveId,
}: ProjectsTimelineProps) => {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
              Signal Tracking
            </p>
            <h2 className="mt-2 text-xl font-medium text-white/95">
              Orbital Sequence
            </h2>
          </div>
          <WaterBearerMark />
        </div>

        <div className="relative">
          {/* FLOWING LINE */}
          <div className="absolute left-7 top-0 bottom-0 w-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="absolute inset-x-0 h-28 rounded-full bg-gradient-to-b from-transparent via-cyan-300/90 to-transparent blur-[1px]"
              initial={{ top: -112 }}
              animate={{ top: "100%" }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>

          <div className="space-y-6">
            {sortedProjects.map((project, index) => {
              const isActive = project.id === activeProject.id;

              return (
                <button
                  key={project.id}
                  onClick={() => setActiveId(project.id)}
                  className="group block w-full text-left"
                >
                  <div
                    className={`relative flex gap-4 rounded-[24px] border p-4 transition-all duration-300 ${
                      isActive
                        ? "border-cyan-300/40  shadow-[0_0_30px_rgba(34,211,238,0.12)]"
                        : "border-white/8  hover:border-white/15 hover:bg-white/[0.05]"
                    }`}
                  >
                    {/* NODE */}
                    <div className="relative flex w-6 shrink-0 justify-center pt-1">
                      <motion.div
                        animate={
                          isActive
                            ? {
                                scale: [1, 1.18, 1],
                                boxShadow: [
                                  "0 0 0px rgba(34,211,238,0.3)",
                                  "0 0 16px rgba(34,211,238,0.9)",
                                  "0 0 0px rgba(34,211,238,0.3)",
                                ],
                              }
                            : {}
                        }
                        transition={{
                          duration: 2.2,
                          repeat: isActive ? Infinity : 0,
                          ease: "easeInOut",
                        }}
                        className={`relative z-10 mt-1 h-3.5 w-3.5 rounded-full border ${
                          isActive
                            ? "border-cyan-100 bg-cyan-300"
                            : "border-white/40 bg-white/20"
                        }`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-200/65">
                            Node {formatProjectIndex(index)}
                          </p>
                          <h3 className="mt-1 text-lg font-medium text-white">
                            {project.name}
                          </h3>
                        </div>

                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
                          {project.type}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-white/55">
                        {project.date}
                      </p>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/70">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
