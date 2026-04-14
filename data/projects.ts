export type ProjectItem = {
  id: string;
  name: string;
  slug?: string;
  date: string;
  type: "website" | "app";
  description: string;
  stack: string[];
  featured?: boolean;
  github?: string;
  liveDemo?: string;
};

export const projectItems: ProjectItem[] = [
  {
    id: "my-social",
    name: "My Social",
    date: "April 28, 2025",
    type: "app",
    description:
      "Full-stack photo sharing social media platform with two-step authentication, OTP email verification, user search, real-time notifications, and interactive social features including likes, saves, and comments. Built with comprehensive unit, integration, and end-to-end testing using Jest, React Testing Library, and Cypress.",
    stack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Jest",
      "React Testing Library",
      "Cypress",
    ],
    github: "https://github.com/CassidyPriestley/mySocial-frontend",
    liveDemo: "https://cassidy-mysocial.netlify.app/",
  },
  {
    id: "brainwave",
    name: "Brainwave",
    date: "June 26, 2025",
    type: "app",
    description:
      "Full-stack AI image generator with authentication and a credit-based usage system. Users can register, log in, and generate images using the ClipDrop API with a limited credit allowance.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT Auth",
      "ClipDrop API",
    ],
    github: "https://github.com/CassidyPriestley/brainwave",
    liveDemo: "https://cassidy-brainwave.netlify.app/",
  },
  {
    id: "asl-alpha",
    name: "ASL Alpha",
    date: "Feb 21, 2026",
    type: "app",
    description:
      "Interactive American Sign Language learning application featuring Learn and Game modes with real-time gesture recognition and visual feedback. Built with MediaPipe hand tracking on the frontend and a custom-trained AI model on the backend using FastAPI, TensorFlow, and Keras to interpret ASL alphabet signs in real time.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "MediaPipe",
      "Python",
      "FastAPI",
      "TensorFlow",
      "Keras",
    ],
    github: "https://github.com/CassidyPriestley/aslalpha",
    liveDemo: "https://asl-alpha.netlify.app/",
  },
  {
    id: "iphone-site",
    name: "Apple iPhone",
    date: "Feb 8, 2025",
    type: "website",
    description:
      "Frontend-focused Apple iPhone 15 inspired website featuring immersive 3D models and smooth animations. Built with React Three Fiber and GSAP to deliver a visually rich, interactive product experience.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "GSAP",
    ],

    github: "https://github.com/CassidyPriestley/iphone-site",
    liveDemo: "https://cassidyiphonesite.netlify.app/",
  },
  {
    id: "travel-site",
    name: "Travel Site",
    date: "March 13, 2025",
    type: "website",
    description:
      "Responsive frontend travel website built with Next.js and TypeScript. Features animated sections, interactive carousels, and a polished modern UI for showcasing destinations and travel content.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AOS",
      "Swiper",
      "React Multi Carousel",
    ],
    github: "https://github.com/CassidyPriestley/travel-site",
    liveDemo: "https://cassidy-travel-site.vercel.app/",
  },
];
