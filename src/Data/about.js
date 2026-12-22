import {
  FiBriefcase,
  FiDatabase,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMonitor,
  FiPhone,
  FiUser,
} from "react-icons/fi";

export const expertise = [
  {
    icon: <FiMonitor size={22} />,
    title: "Frontend Development",
    description:
      "Building responsive, accessible and interactive user interfaces using React.js, Next.js, MUI and Tailwind CSS.",
  },
  {
    icon: <FiDatabase size={22} />,
    title: "Backend Development",
    description:
      "Developing RESTful APIs, server-side applications and database solutions using Node.js, Express.js and MongoDB.",
  },
  {
    icon: <FiLayers size={22} />,
    title: "Full Stack Solutions",
    description:
      "Combining frontend and backend technologies to build complete, scalable web applications.",
  },
];

export const personalInfo = [
  { icon: <FiUser />, label: "Name", value: "Noman Hassan" },
  {
    icon: <FiBriefcase />,
    label: "Profession",
    value: "Junior MERN Stack Developer",
  },
  { icon: <FiDatabase />, label: "Experience", value: "1+ Year" },
  { icon: <FiMapPin />, label: "Location", value: "Lahore, Pakistan" },
  { icon: <FiMail />, label: "Email", value: "malikhassanhu55@gmail.com" },
  { icon: <FiPhone />, label: "Phone", value: "+92 319 5586305" },
];
