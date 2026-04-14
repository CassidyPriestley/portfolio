export type NavStar = {
  id: string;
  name: string;
  label: string;
  href: string;
  x: number;
  y: number;
  size: number;
  glowDelay?: number;
  labelPosition?:
    | "top"
    | "top-left"
    | "top-right"
    | "bottom"
    | "bottom-left"
    | "bottom-right"
    | "left"
    | "right";
};

export type ProjectStarPosition = {
  id: string;
  projectId: string;
  x: number;
  y: number;
  size: number;
  delay?: number;
};

export type ConstellationConnection = [string, string];

export const navStars: NavStar[] = [
  {
    id: "gamma",
    name: "Gamma Aquarii",
    label: "About",
    href: "/about",
    x: 16,
    y: 39,
    size: 18,
    glowDelay: 0,
    labelPosition: "right",
  },
  {
    id: "pi",
    name: "Pi Aquarii",
    label: "Projects",
    href: "/projects",
    x: 58,
    y: 24,
    size: 18,
    glowDelay: 0.4,
    labelPosition: "top",
  },
  {
    id: "eta",
    name: "Eta Aquarii",
    label: "Contact",
    href: "/contact",
    x: 84,
    y: 54,
    size: 18,
    glowDelay: 0.8,
    labelPosition: "bottom",
  },
  {
    id: "zeta",
    name: "Zeta Aquarii",
    label: "Resume",
    href: "/CassidyPriestley-resume.pdf",
    x: 10,
    y: 78,
    size: 18,
    glowDelay: 1.2,
    labelPosition: "right",
  },
];

export const projectStarPositions: ProjectStarPosition[] = [
  {
    id: "proj-1",
    projectId: "my-social",
    x: 36,
    y: 14,
    size: 11,
    delay: 0.2,
  },
  {
    id: "proj-2",
    projectId: "brainwave",
    x: 47,
    y: 17,
    size: 10,
    delay: 0.4,
  },
  {
    id: "proj-3",
    projectId: "asl-alpha",
    x: 53,
    y: 24,
    size: 10,
    delay: 0.6,
  },
  {
    id: "proj-4",
    projectId: "iphone-site",
    x: 27,
    y: 56,
    size: 10,
    delay: 0.8,
  },
  {
    id: "proj-5",
    projectId: "travel-site",
    x: 50,
    y: 57,
    size: 10,
    delay: 1,
  },
];
export const constellationConnections: ConstellationConnection[] = [
  ["gamma", "proj-1"],
  ["proj-1", "proj-2"],
  ["proj-2", "proj-3"],
  ["proj-3", "pi"],
  ["pi", "eta"],
  ["gamma", "proj-4"],
  ["proj-4", "zeta"],
  ["proj-3", "proj-5"],
];
