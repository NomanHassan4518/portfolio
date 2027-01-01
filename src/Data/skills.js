import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiMui,
  SiJsonwebtokens,
  SiMongoose,
} from "react-icons/si";

import { TbApi, TbDeviceMobileCode } from "react-icons/tb";
import { HiSparkles } from "react-icons/hi2";

export const coreSkills = [
  {
    key: "reactNext",
    name: "React.js & Next.js",
    category: "Frontend",
    categoryKey: "frontend",
    description:
      "Component-driven applications, custom hooks, SSR/SSG, and optimized client-side rendering.",
    tags: ["React.js", "Next.js", "Hooks", "React Router"],
    icon: <FaReact />,
  },
  {
    key: "nodeExpress",
    name: "Node.js & Express.js",
    category: "Backend",
    categoryKey: "backend",
    description:
      "RESTful API development, custom middleware, JWT authentication, and server-side logic.",
    tags: ["REST APIs", "Middleware", "JWT Auth", "MVC"],
    icon: <FaNodeJs />,
  },
  {
    key: "mongoMongoose",
    name: "MongoDB & Mongoose",
    category: "Database",
    categoryKey: "database",
    description:
      "NoSQL database management, schema design, CRUD operations, and data modeling.",
    tags: ["MongoDB Atlas", "Mongoose", "CRUD", "Aggregation"],
    icon: <SiMongodb />,
  },
  {
    key: "jsTypeScript",
    name: "JavaScript & TypeScript",
    category: "Languages",
    categoryKey: "languages",
    description:
      "Modern ES6+ syntax, asynchronous programming, type safety, and modular code.",
    tags: ["ES6+", "TypeScript", "Async/Await", "DOM"],
    icon: <SiJavascript />,
  },
  {
    key: "tailwindUi",
    name: "Tailwind CSS & UI Libraries",
    category: "Frontend",
    categoryKey: "frontend",
    description:
      "Responsive layouts, dark mode theming, and reusable interface components.",
    tags: ["Tailwind CSS", "Material UI", "Ant Design", "Bootstrap"],
    icon: <SiTailwindcss />,
  },
  {
    key: "stateManagement",
    name: "State Management",
    category: "Frontend",
    categoryKey: "frontend",
    description:
      "Managing application state and maintaining predictable data flow.",
    tags: ["Redux Toolkit", "Zustand", "Context API"],
    icon: <SiRedux />,
  },
];

export const techStackBadges = [
  { key: "mongodb", name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
  {
    key: "express",
    name: "Express.js",
    icon: <SiExpress className="text-gray-700 dark:text-gray-200" />,
  },
  { key: "react", name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
  { key: "node", name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
  {
    key: "javascript",
    name: "JavaScript",
    icon: <SiJavascript className="text-[#F7DF1E]" />,
  },
  { key: "typescript", name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
  {
    key: "next",
    name: "Next.js",
    icon: <SiNextdotjs className="text-black dark:text-white" />,
  },
  { key: "tailwind", name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { key: "mui", name: "Material UI", icon: <SiMui className="text-[#007FFF]" /> },
  { key: "redux", name: "Redux Toolkit", icon: <SiRedux className="text-[#764ABC]" /> },
  { key: "zustand", name: "Zustand", icon: <HiSparkles className="text-[#34B7A7]" /> },
  {
    key: "mongoose",
    name: "Mongoose",
    icon: <SiMongoose className="text-[#880000] dark:text-[#E06C75]" />,
  },
  { key: "rest", name: "REST APIs", icon: <TbApi className="text-[#34B7A7]" /> },
  { key: "jwt", name: "JWT Auth", icon: <SiJsonwebtokens className="text-[#D63AFF]" /> },
  { key: "html", name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" /> },
  { key: "css", name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { key: "git", name: "Git & GitHub", icon: <FaGitAlt className="text-[#F05032]" /> },
  {
    key: "responsive",
    name: "Responsive Design",
    icon: <TbDeviceMobileCode className="text-[#34B7A7]" />,
  },
];

export const categories = [
  "all",
  "frontend",
  "backend",
  "database",
  "languages",
];
