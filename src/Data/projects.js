import AmaraCollection from "../Assets/Images/amara-collection.jpg"
import AITripPlanner from "../Assets/Images/ai-trip-planner.jpg"
import thebooksplatform from "../Assets/Images/the-books-platform.jpg"
import weatherapp from "../Assets/Images/weatherApp.jpg"
import zoki from "../Assets/Images/zooki.jpg"

export const projects = [
  {
    key: "amara",
    number: "01",
    name: "Amara Collection",
    title: "Multi-Tenant E-Commerce Platform",
    category: "Full Stack Development",
    description:
      "A scalable multi-tenant e-commerce platform that allows multiple stores to operate independently through a centralized system, with dedicated store management and role-based access.",
    image: AmaraCollection,
    imageWidth: 1354,
    imageHeight: 604,
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zustand",
      "MUI",
    ],
    features: [
      "Multi-store management",
      "Role-based authentication",
      "Product management",
      "Admin dashboards",
    ],
    live: "https://amaracollection.store/",
    featured: true,
  },
  {
    key: "trip",
    number: "02",
    name: "AI Trip Planner",
    title: "AI-Powered Travel Application",
    category: "Final Year Project",
    description:
      "An intelligent travel planning application that helps users create personalized travel itineraries based on their destination, preferences, and budget using AI-powered recommendations.",
    image: AITripPlanner,
    imageWidth: 1350,
    imageHeight: 602,
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Tailwind CSS",
    ],
    features: [
      "Personalized itineraries",
      "AI-powered recommendations",
      "Budget estimation",
      "Destination-based planning",
    ],
    live: "https://ai-trip-planner-fyp.vercel.app/",
    featured: true,
  },
  {
    key: "books",
    number: "03",
    name: "The Books Platform",
    title: "MERN Stack Application",
    category: "Full Stack Development",
    description:
      "A book platform developed with the MERN stack, featuring a responsive user interface and modern full-stack application architecture.",
    image: thebooksplatform,
    imageWidth: 1343,
    imageHeight: 644,
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
    ],
    live: "https://booksplatform-shpg.vercel.app/",
  },
  {
    key: "clearsky",
    number: "04",
    name: "ClearSky",
    title: "Weather Application",
    category: "Third-Party API Integration",
    description:
      "A modern weather application that integrates weather data through an external API and presents information through a clean, responsive interface.",
    image: weatherapp,
    imageWidth: 1351,
    imageHeight: 647,
    technologies: ["React.js", "OpenWeather API", "Tailwind CSS"],
    live: "https://weatherapp-neon-pi.vercel.app/",
  },
  {
    key: "zooki",
    number: "05",
    name: "Zooki Product",
    title: "Product Landing Page",
    category: "Frontend Development",
    description:
      "A modern product landing page designed to present product information and features through an engaging interface.",
    image: zoki,
    imageWidth: 1346,
    imageHeight: 583,
    technologies: ["React.js", "Bootstrap"],
    live: "https://zooki-product.vercel.app/",
  },
];