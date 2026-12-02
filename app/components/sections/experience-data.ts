/*
  CV data: tech stack groups and work experience.
  Edit the arrays below to update the Work/CV section.
*/
import type { IconType } from "react-icons";
import {
  MdCode,
  MdDns,
  MdDeveloperMode,
  MdWeb,
  MdShoppingCart,
  MdAccountBalance,
} from "react-icons/md";

export const LANGUAGES = ["JavaScript", "TypeScript", "Golang", "PHP"];
export const FRONTEND = [
  "ReactJS",
  "React Native",
  "NextJS",
  "Vue",
  "Angular",
  "Redux Toolkit",
  "Context API",
];
export const BACKEND = [
  "Node.js",
  "Express",
  "Koa",
  "Sequelize",
  "Echo",
  "Revel",
  "Lumen",
  "Laravel",
  "Eloquent",
  "Puppeteer",
];
export const STYLING = [
  "SCSS",
  "CSS",
  "CSS3",
  "HTML",
  "HTML5",
  "Tailwind CSS",
  "Bootstrap",
  "Material UI",
];
export const BUILD_TOOLS = ["Vite", "Webpack", "Babel"];
export const DATA_LAYER = ["GraphQL", "Contentful", "VTEX IO", "VTEX Faststore",];
export const DATABASES = [
  "MySQL",
  "PostgreSQL",
  "RDS",
  "MongoDB",
  "DynamoDB",
  "Master Data V1 & V2 (VTEX)",
];
export const CLOUD_DEVOPS = [
  "AWS (Lambda, S3, EC2, CloudFormation, API Gateway)",
  "GCP (Firebase)",
  "CI/CD with GitHub Actions",
  "Docker",
  "Git & Git pre-commit hooks",
  "JWT & Auth0",
  "ESLint & SonarQube",
];
export const METHODOLOGIES = [
  "Asana & Jira",
  "Figma & Design Systems",
  "SCRUM & Agile",
];

export type ExperienceItem = {
  icon: IconType;
  role: string;
  company: string;
  location: string;
  period: string;
  accent: "cyan" | "violet";
  points: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    icon: MdDeveloperMode,
    role: "Frontend Tech Lead",
    company: "Vinneren",
    location: "Álvaro Obregón, Ciudad de México",
    period: "JUN 2023 - PRESENT",
    accent: "cyan" as const,
    points: [
      "In charge of project estimation, decision making and proposing alternatives for client requirements; managing workflows, roadmaps and discovery sessions; handling resource allocation, interviews and hiring; supporting project analysis and developer growth through one-on-ones and career plans; and enhancing software development via code reviews, pair programming and the implementation of new technologies.",
      "Soft skills include adaptability, problem-solving, decision-making, proactive communication, teamwork, time management, peer support and project leadership.",
      "Responsible for development of new modules, improving user experience, and maintaining and improving the performance of the platform with multiple technologies such as ReactJS, NextJS, Jest, GraphQL, VTEX IO, Node.js, Koa.js, Express.js, Redux, Zustand and Context for state management, and K6/Grafana for stress tests.",
      "Integration of AI into the development process to improve deployment pipelines and code quality with SonarQube; researching and building new platforms in hours with Stitch/Figma Make, Nano Banana and Antigravity (GCP) / Kiro (AWS, skills, steerings, hooks).",
    ],
  },
  {
    icon: MdCode,
    role: "Fullstack Developer (Freelance)",
    company: "Gladdi / Smart Teaching",
    location: "Las Arboledas, Aguascalientes",
    period: "JAN 2023 - JUN 2023",
    accent: "violet" as const,
    points: [
      "Fullstack Developer responsible for developing new modules, improving user experience, proposing solutions and making technical decisions to address diverse challenges.",
      "Developed middlewares, REST services, cron jobs and third-party API integrations using Sequelize, Node.js, Express.js, JWT and AWS services (S3, Rekognition, EC2, RDS).",
      "Built applications with Angular, Angular Material, Bootstrap, RxJS, TypeScript and JavaScript.",
      "Tools and methodologies: Jira, Bitbucket, Figma, E/R diagrams and SCRUM methodology.",
    ],
  },
  {
    icon: MdWeb,
    role: "Frontend Developer",
    company: "Homie",
    location: "Av. Paseo de la Reforma 296, CDMX",
    period: "MAY 2022 - DEC 2022",
    accent: "cyan" as const,
    points: [
      "Developed enhancements, fixed issues and integrated third-party APIs.",
      "Built new modules with React and Next.js.",
      "Implemented unit and e2e testing using Jest and Cypress.",
      "Utilized Git pre-commit hooks for automated formatting and testing.",
      "Managed tasks with Asana and collaborated on designs via Figma.",
    ],
  },
  {
    icon: MdShoppingCart,
    role: "Fullstack Developer",
    company: "Corebiz",
    location: "Blvd. Miguel de Cervantes Saavedra 25, CDMX",
    period: "APR 2020 - MAY 2022",
    accent: "violet" as const,
    points: [
      "Developed custom apps with React for VTEX (Brazilian ecommerce platform).",
      "Created ecommerce sites with technologies such as React, Node.js and GraphQL.",
      "Built layouts using Store Framework (VTEX).",
      "Consumed and created REST APIs, and used GraphQL on the client side.",
    ],
  },
  {
    icon: MdDns,
    role: "Fullstack Developer",
    company: "Insaite",
    location: "Av. Ejército Nacional 351, CDMX",
    period: "MAY 2019 - MAR 2020",
    accent: "cyan" as const,
    points: [
      "Analysis, processing and resolution of problems, proposing solutions with algorithms and implementation in code.",
      "Development of web applications with React, React Native and Vue.",
      "Development of RESTful APIs with Go and Node.js.",
      "Cloud architecture with Microsoft Azure, Amazon AWS and GCP.",
      "Version control with Bitbucket and task management with Jira using SCRUM methodology.",
      "Used frameworks and services such as PuppeteerJS, Echo, Gorm, AWS SAM, EC2, S3, CloudFormation, API Gateway, RDS, DynamoDB, MySQL, PostgreSQL, MongoDB and Lambda.",
    ],
  },
  {
    icon: MdAccountBalance,
    role: "Fullstack Developer Semi Sr.",
    company: "CPA Vision",
    location: "Polanco, Hegel 141, CDMX",
    period: "FEB 2017 - MAY 2019",
    accent: "violet" as const,
    points: [
      "Development of systems for accounting and finance.",
      "Used the MVC architecture pattern with PHP and the Laravel and Lumen frameworks.",
      "Microservices architecture in Go with the Revel framework.",
      "Used MySQL databases and GCP services.",
    ],
  },
];
