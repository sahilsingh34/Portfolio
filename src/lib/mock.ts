// Mock data for Sahil Singh's Terminal Portfolio
// Each command is a scroll-triggered scene in the terminal timeline.

export const profile = {
  name: "Sahil Singh",
  title: "Cloud & DevOps Enthusiast",
  location: "Mumbai, India",
  email: "sahilsingh1111345@gmail.com",
  phone: "+91 7498296288",
  prompt: "sahil@cloud:~$",
};

export interface CommandData {
  id: string;
  cmd: string;
  kind: string;
  output: string[] | Record<string, string[]>;
  meta?: {
    name: string;
    stack: string[];
    status: string;
  };
}

// Ordered command timeline — each entry becomes a scroll scene.
export const commands: CommandData[] = [
  {
    id: "init",
    cmd: "init",
    kind: "boot",
    output: [
      "booting system...",
      "loading kernel modules...",
      "mounting /home/sahil ...",
      "loading profile ... [OK]",
    ],
  },
  {
    id: "whoami",
    cmd: "whoami",
    kind: "identity",
    output: [
      "Sahil Singh",
      "Cloud & DevOps Enthusiast",
      "Mumbai, India",
    ],
  },
  {
    id: "education",
    cmd: "cat education.txt",
    kind: "list",
    output: [
      "BCA — Ln College, Mumbai (2021–2024)",
      "HSC — Viva College (82%)",
    ],
  },
  {
    id: "skills",
    cmd: "show skills",
    kind: "skills",
    output: {
      "Cloud & DevOps": ["Linux", "Git", "GitHub Actions", "Docker", "Jenkins (basics)", "AWS", "GCP"],
      "Networking": ["TCP/IP", "DNS", "VPC", "Subnets", "OSI Model"],
      "Programming": ["Python"],
      "Web": ["HTML", "CSS", "REST APIs"],
      "AI Tools": ["ChatGPT", "Claude", "Antigravity"],
    },
  },
  {
    id: "projects-ls",
    cmd: "ls projects/",
    kind: "projects-index",
    output: ["skillmatch-ai/", "tim-platform/", "voice-agent/"],
  },
  {
    id: "skillmatch-ai",
    cmd: "open skillmatch-ai",
    kind: "project",
    meta: {
      name: "skillmatch-ai",
      stack: ["Next.js", "OpenAI", "Vercel"],
      status: "deployed",
    },
    output: [
      "AI job matching platform",
      "deployed on vercel",
      "automated candidate profiling",
      "semantic match between roles and resumes",
    ],
  },
  {
    id: "tim-platform",
    cmd: "open tim-platform",
    kind: "project",
    meta: {
      name: "tim-platform",
      stack: ["Node.js", "Express", "MongoDB", "Meta API"],
      status: "production",
    },
    output: [
      "whatsapp automation system",
      "real-time CRM",
      "meta API integration",
      "mongodb + express backend",
    ],
  },
  {
    id: "voice-agent",
    cmd: "open voice-agent",
    kind: "project",
    meta: {
      name: "voice-agent",
      stack: ["Groq LLM", "Deepgram", "Sarvam", "WebSockets"],
      status: "research",
    },
    output: [
      "real-time voice AI system",
      "groq LLM + deepgram + sarvam",
      "low latency architecture",
      "sub-400ms end-to-end response",
    ],
  },
  {
    id: "pipeline",
    cmd: "run pipeline.sh",
    kind: "pipeline",
    output: ["code", "build", "docker", "deploy", "cloud"],
  },
  {
    id: "history",
    cmd: "history",
    kind: "list",
    output: [
      "learning cloud computing",
      "practicing docker & CI/CD",
      "exploring AI integrations",
      "building production-grade pipelines",
    ],
  },
  {
    id: "contact",
    cmd: "contact --me",
    kind: "contact",
    output: [
      "Email: sahilsingh1111345@gmail.com",
      "Phone: +91 7498296288",
    ],
  },
  {
    id: "exit",
    cmd: "exit",
    kind: "exit",
    output: ["Let's build scalable systems together."],
  },
];
