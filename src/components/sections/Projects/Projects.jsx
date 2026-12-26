import { SectionHeader } from "../../atoms";
import { ProjectCard } from "../../molecules";
import trainRadarImage from "../../../assets/projects/trainradar.jpg";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "TrainRadar",
    tagline: "Live UK rail, plotted in real time.",
    featured: true,
    image: trainRadarImage,
    description:
      "A real-time train tracking application inspired by FlightRadar. Track all trains passing through any UK station for the current day, view platform numbers, complete train trajectories plotted on interactive OpenStreetMap, real-time arrival/departure times, delays, and cancellation status.",
    tech: [
      "React",
      "Redux Toolkit",
      "Leaflet",
      "Node.js",
      "Material UI",
      "Tailwind CSS",
    ],
    github: "https://github.com/suhaibk9/RealtimTrains_Frontend",
    live: "https://realtim-trains-frontend.vercel.app",
  },
  {
    title: "NetflixGPT",
    description:
      "A Netflix clone using TMDB API and Firebase authentication with OpenAI GPT-3.5 integration for movie recommendations. Built with React, Tailwind CSS, and React Router DOM.",
    tech: ["React", "Tailwind CSS", "React Router DOM", "Firebase", "OpenAI", "TMDB API"],
    github: "https://github.com/suhaibk9/NetflixGPT",
    live: "https://netflixgpt-react-front.vercel.app",
  },
  {
    title: "FoodApp",
    description:
      "A food ordering web app with real-time cart management and Stripe checkout. Browse restaurants, manage your basket, and pay securely.",
    tech: ["React", "Redux", "Tailwind CSS", "Stripe"],
    github: "https://github.com/suhaibk9/FoodApp-React",
    live: "https://foodapp-react-peach.vercel.app",
  },
  {
    title: "Book Nest",
    description:
      "A Goodreads-style book tracker where you can browse titles, organise reading lists with default or custom shelves, and manage your library on any device.",
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "DaisyUI", "Axios"],
    github: "https://github.com/suhaibk9/GoodReads_FE",
    live: "https://good-reads-fe.vercel.app",
  },
  {
    title: "AlgoQuest",
    badge: "Microservices",
    description:
      "An algorithm learning platform built with a microservices architecture using Node.js, Fastify, TypeScript, Docker, Redis, and MongoDB, supporting real-time communication via WebSockets.",
    tech: ["Node.js", "Fastify", "TypeScript", "Docker", "Redis", "MongoDB", "WebSockets"],
    github: "https://github.com/suhaibk9/AlgoQuest_Backend",
    live: null,
  },
];

const Projects = () => {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <SectionHeader
          index="03"
          label="Projects"
          title="Things I've built"
          accent="for fun."
          subtitle="Side projects where I get to play with new ideas end-to-end."
        />

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              index={String(index + 1).padStart(2, "0")}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
