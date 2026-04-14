export type OrbitCategory = {
  id: string;
  label: string;
  items: string[];
  position: {
    x: string;
    y: string;
  };
};

export const featuredStack: string[] = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "MongoDB",
];

export const orbitCategories: OrbitCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    position: { x: "50%", y: "10%" },
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express", "FastAPI"],
    position: { x: "82%", y: "32%" },
  },
  {
    id: "ai",
    label: "AI / ML",
    items: ["Python", "TensorFlow", "Keras", "MediaPipe"],
    position: { x: "76%", y: "74%" },
  },
  {
    id: "database",
    label: "Database",
    items: ["MongoDB", "Firebase", "Cloudinary"],
    position: { x: "50%", y: "90%" },
  },
  {
    id: "testing",
    label: "Testing",
    items: ["Jest", "React Testing Library", "Cypress"],
    position: { x: "18%", y: "68%" },
  },
  {
    id: "motion3d",
    label: "3D / Motion",
    items: ["Three.js", "React Three Fiber", "Drei", "GSAP"],
    position: { x: "15%", y: "28%" },
  },
];

export const orbitTheme = {
  frontend: {
    border: "border-cyan-300/50",
    bg: "bg-cyan-300/15",
    text: "text-cyan-200/80",
    panelBorder: "border-cyan-300/20",
    coreShadow: "shadow-[0_0_45px_rgba(34,211,238,0.22)]",
  },
  backend: {
    border: "border-indigo-300/50",
    bg: "bg-indigo-300/15",
    text: "text-indigo-200/80",
    panelBorder: "border-indigo-300/20",
    coreShadow: "shadow-[0_0_45px_rgba(129,140,248,0.22)]",
  },
  ai: {
    border: "border-orange-400/50",
    bg: "bg-orange-400/15",
    text: "text-orange-200/80",
    panelBorder: "border-orange-400/20",
    coreShadow: "shadow-[0_0_45px_rgba(251,146,60,0.25)]",
  },
  database: {
    border: "border-emerald-300/50",
    bg: "bg-emerald-300/15",
    text: "text-emerald-200/80",
    panelBorder: "border-emerald-300/20",
    coreShadow: "shadow-[0_0_45px_rgba(110,231,183,0.22)]",
  },
  testing: {
    border: "border-amber-300/50",
    bg: "bg-amber-300/15",
    text: "text-amber-200/80",
    panelBorder: "border-amber-300/20",
    coreShadow: "shadow-[0_0_45px_rgba(252,211,77,0.22)]",
  },
  motion3d: {
    border: "border-pink-300/50",
    bg: "bg-pink-300/15",
    text: "text-pink-200/80",
    panelBorder: "border-pink-300/20",
    coreShadow: "shadow-[0_0_45px_rgba(249,168,212,0.22)]",
  },
} as const;
