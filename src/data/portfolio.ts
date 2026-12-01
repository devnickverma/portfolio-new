export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Nikhil Verma",
  headline: "Computer Science Engineer — Python Backend, Full-Stack & Applied AI",
  location: "Indore, MP, India",
  bio: "Computer Science graduate with hands-on experience in Python backend and full-stack development using REST APIs, relational databases, and applied AI. Experienced with asynchronous processing, OAuth authentication, document-to-video generation, and machine learning.",
  email: "devnickverma@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=devnickverma@gmail.com&su=Software%20Engineering%20Opportunity",
  github: "https://github.com/devnickverma",
  linkedin: "https://linkedin.com/in/devnickverma",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Backend & APIs",
    items: ["Flask", "FastAPI", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Data & ML",
    items: [
      "PostgreSQL",
      "Supabase",
      "MySQL",
      "SQLite",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
    ],
  },
  {
    title: "AI & Media",
    items: ["Gemini API", "Deepgram API", "OpenCV", "MediaPipe", "FFmpeg"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Linux"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "Indew Technology Pvt. Ltd.",
    period: "Jul 2025 – Aug 2025",
    location: "Indore, MP",
    highlights: [
      "Developed modular Python backend components and REST APIs supporting core application features and internal data workflows.",
      "Implemented backend validation and integration testing to improve schema compliance, data fidelity, and service reliability.",
      "Utilized Git/GitHub branch workflows, code reviews, merge-conflict resolution, and version-controlled delivery across engineering tasks.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "TechnoHacks Solutions Pvt. Ltd.",
    period: "Jun 2024",
    location: "Remote",
    highlights: [
      "Developed responsive web interfaces and modular components, connecting client-side forms with backend endpoints.",
      "Implemented interactive UI features with HTML, CSS, JavaScript, and Bootstrap while integrating RESTful data flows.",
    ],
  },
];

export const EDUCATION = {
  institution: "Prestige Institute of Engineering Management & Research (PIEMR)",
  location: "Indore, MP",
  degree: "B.Tech. in Computer Science Engineering",
  period: "Jun 2022 – 2026",
  cgpa: "7.08 / 10",
};
