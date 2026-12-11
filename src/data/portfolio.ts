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
  bio: "Computer Science graduate with hands-on experience in Python backend and full-stack development using REST APIs, relational databases, and applied AI. Experienced in asynchronous job queues, OAuth authentication, multimodal media processing, and cross-border remote collaboration.",
  email: "devnickverma@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=devnickverma@gmail.com&su=Software%20Engineering%20Opportunity",
  github: "https://github.com/devnickverma",
  linkedin: "https://linkedin.com/in/devnickverma",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend & APIs",
    items: ["Flask", "Node.js", "Express.js", "REST APIs", "Streamlit"],
  },
  {
    title: "Frontend & Mobile",
    items: ["React.js", "Next.js", "React Native", "HTML", "CSS", "Bootstrap"],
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
    title: "AI, Media & Automation",
    items: [
      "Gemini API",
      "Deepgram API",
      "OpenCV",
      "MediaPipe",
      "dlib",
      "FFmpeg",
      "n8n",
    ],
  },
  {
    title: "DevOps & Tools",
    items: [
      "Docker",
      "GitHub Actions",
      "Streamlit Cloud",
      "Git",
      "GitHub",
      "Linux",
      "Postman",
      "Cursor",
      "Claude Code",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "Indew Technology Pvt. Ltd.",
    period: "Jul 2025 – Aug 2025",
    location: "Indore, India",
    highlights: [
      "Built and refined responsive UI components, including navigation systems and styling, using HTML, CSS, JavaScript, and React based on design research.",
      "Assisted in developing a Python authentication module and executed functional testing to verify reliability.",
      "Collaborated with senior developers through design reviews, code sharing, and Git/GitHub workflows to iterate on assigned features.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "TechnoHacks Solutions Pvt. Ltd.",
    period: "Jun 2024",
    location: "Remote",
    highlights: [
      "Developed responsive frontend components and styling using HTML, CSS, and JavaScript to support clean, user-friendly layouts.",
      "Assisted developers with backend testing to verify core functionality and identify integration issues early.",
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
