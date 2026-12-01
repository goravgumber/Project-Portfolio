export interface SkillCategory {
  id: string
  title: string
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Basic Software Design Principles",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["React.js", "Next.js"],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Fastify",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Socket.IO",
      "JWT Authentication",
      "Role-Based Access Control",
    ],
  },
  {
    id: "databases-orm",
    title: "Databases and ORM",
    items: [
      "MongoDB",
      "PostgreSQL",
      "SQLite / FTS5",
      "MySQL",
      "Redis",
      "Prisma",
      "Neon",
      "Supabase",
      "MongoDB Atlas",
    ],
  },
  {
    id: "ai-retrieval",
    title: "AI & Retrieval",
    items: [
      "RAG",
      "BM25",
      "TF-IDF",
      "Reciprocal-Rank Fusion",
      "Ollama",
      "LLM Integrations",
    ],
  },
  {
    id: "infra-deployment",
    title: "Infrastructure and Deployment",
    items: [
      "Linux",
      "Docker",
      "Kubernetes",
      "Nginx",
      "VPS",
      "Vercel",
      "Render",
      "Railway",
      "Cloudflare",
      "GoDaddy",
    ],
  },
  {
    id: "dev-tools",
    title: "Developer Tools",
    items: ["Git", "GitHub", "GitHub Actions", "Postman", "curl"],
  },
]
