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
    key: "frontend",
  },
  {
    icon: <FiDatabase size={22} />,
    key: "backend",
  },
  {
    icon: <FiLayers size={22} />,
    key: "fullStack",
  },
];

export const personalInfo = [
  { icon: <FiUser />, key: "name", value: "Noman Hassan" },
  {
    icon: <FiBriefcase />,
    key: "profession",
    value: "Junior MERN Stack Developer",
  },
  { icon: <FiDatabase />, key: "experience", value: "1+ Year" },
  { icon: <FiMapPin />, key: "location", value: "Lahore, Pakistan" },
  { icon: <FiMail />, key: "email", value: "malikhassanhu55@gmail.com" },
  { icon: <FiPhone />, key: "phone", value: "+92 319 5586305" },
];
