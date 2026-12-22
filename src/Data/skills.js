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
    name: "React.js & Next.js",
    category: "Frontend",
    description:
      "Component-driven applications, custom hooks, SSR/SSG, and optimized client-side rendering.",
    tags: ["React.js", "Next.js", "Hooks", "React Router"],
    icon: <FaReact />,
  },
  {
    name: "Node.js & Express.js",
    category: "Backend",
    description:
      "RESTful API development, custom middleware, JWT authentication, and server-side logic.",
    tags: ["REST APIs", "Middleware", "JWT Auth", "MVC"],
    icon: <FaNodeJs />,
  },
  {
    name: "MongoDB & Mongoose",
    category: "Database",
    description:
      "NoSQL database management, schema design, CRUD operations, and data modeling.",
    tags: ["MongoDB Atlas", "Mongoose", "CRUD", "Aggregation"],
    icon: <SiMongodb />,
  },
  {
    name: "JavaScript & TypeScript",
    category: "Languages",
    description:
      "Modern ES6+ syntax, asynchronous programming, type safety, and modular code.",
    tags: ["ES6+", "TypeScript", "Async/Await", "DOM"],
    icon: <SiJavascript />,
  },
  {
    name: "Tailwind CSS & UI Libraries",
    category: "Frontend",
    description:
      "Responsive layouts, dark mode theming, and reusable interface components.",
    tags: ["Tailwind CSS", "Material UI", "Ant Design", "Bootstrap"],
    icon: <SiTailwindcss />,
  },
  {
    name: "State Management",
    category: "Frontend",
    description:
      "Managing application state and maintaining predictable data flow.",
    tags: ["Redux Toolkit", "Zustand", "Context API"],
    icon: <SiRedux />,
  },
];

export const techStackBadges = [
  { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
  {
    name: "Express.js",
    icon: <SiExpress className="text-gray-700 dark:text-gray-200" />,
  },
  { name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-[#F7DF1E]" />,
  },
  { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-black dark:text-white" />,
  },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { name: "Material UI", icon: <SiMui className="text-[#007FFF]" /> },
  { name: "Redux Toolkit", icon: <SiRedux className="text-[#764ABC]" /> },
  { name: "Zustand", icon: <HiSparkles className="text-[#34B7A7]" /> },
  {
    name: "Mongoose",
    icon: <SiMongoose className="text-[#880000] dark:text-[#E06C75]" />,
  },
  { name: "REST APIs", icon: <TbApi className="text-[#34B7A7]" /> },
  { name: "JWT Auth", icon: <SiJsonwebtokens className="text-[#D63AFF]" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: "Git & GitHub", icon: <FaGitAlt className="text-[#F05032]" /> },
  {
    name: "Responsive Design",
    icon: <TbDeviceMobileCode className="text-[#34B7A7]" />,
  },
];

export const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Languages",
];
