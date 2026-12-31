import trainRadarImage from '../assets/projects/trainradar-route.jpg'
import netflixGptImage from '../assets/projects/netflixgpt.jpg'
import foodAppImage from '../assets/projects/foodapp.jpg'
import bookNestImage from '../assets/projects/booknest.jpg'

export const PROJECTS = [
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
    title: "Velvet Row",
    image: netflixGptImage,
    description:
      "A movie and TV browsing app using TMDB API and Firebase authentication with DeepSeek integration for AI movie recommendations. Built with React, Tailwind CSS, and React Router DOM.",
    tech: ["React", "Tailwind CSS", "React Router DOM", "Firebase", "DeepSeek", "TMDB API"],
    github: "https://github.com/suhaibk9/NetflixGPT",
    live: "https://netflixgpt-react-front.vercel.app",
  },
  {
    title: "FoodApp",
    image: foodAppImage,
    description:
      "A food ordering web app with real-time cart management and Stripe checkout. Browse restaurants, manage your basket, and pay securely.",
    tech: ["React", "Redux", "Tailwind CSS", "Stripe"],
    github: "https://github.com/suhaibk9/FoodApp-React",
    live: "https://foodapp-react-peach.vercel.app",
  },
  {
    title: "Book Nest",
    image: bookNestImage,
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
