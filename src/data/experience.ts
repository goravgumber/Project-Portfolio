export interface ExperienceItem {
  company: string
  role: string
  location: string
  duration: string
  current?: boolean
  highlights: string[]
  stack: string[]
}

export const experiences: ExperienceItem[] = [
  {
    company: "Gharpayy",
    role: "Full Stack Developer Intern",
    location: "Bengaluru",
    duration: "May 2026 – Present",
    current: true,
    highlights: [
      "Develop and maintain a production CRM used by 50+ team members across Bengaluru zones.",
      "Build Fastify and MongoDB services and REST APIs for lead qualification, property matching, call logging, tour scheduling, and quotations.",
      "Work with JWT authentication, modular monolith, and micro-frontend architecture.",
      "Manage Linux deployments with Nginx.",
      "Collaborate through GitHub Actions and pull requests.",
    ],
    stack: ["Fastify", "MongoDB", "JWT", "Nginx", "Linux", "GitHub Actions"],
  },
  {
    company: "Infotact Solutions",
    role: "Software Development Intern",
    location: "Remote",
    duration: "July 2025 – September 2025",
    highlights: [
      "Built backend modules and REST APIs using Node.js, Express.js, and MongoDB.",
      "Implemented JWT authentication and role-based access control.",
      "Worked with Redis caching, MongoDB aggregation pipelines, and Socket.IO.",
      "Contributed to query optimization, debugging, and code reviews.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "JWT"],
  },
]
