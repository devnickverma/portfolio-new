export interface ProjectRepoLink {
  label: string;
  url: string;
  kind?: "live" | "github";
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  role: string;
  summary: string;
  overview: string;
  stack: string[];
  highlights: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  outcomes: string[];
  repoLinks: ProjectRepoLink[];
  screenshots?: ProjectScreenshot[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "bioattend",
    title: "BioAttend",
    category: "Multimodal AI Attendance Management System",
    role: "Full-Stack & Applied AI Engineer",
    summary:
      "Deployed multimodal face and voice attendance platform built with Python, Streamlit, Flask, and Supabase—featuring a hard-gated dlib pipeline verified at 0 false positives across 86 non-enrolled crowd faces.",
    overview:
      "Built and deployed a multimodal face and voice attendance platform using Python, Streamlit, Flask, and Supabase (PostgreSQL JSONB) with role-based Teacher & Student portals and a CPU-optimized Resemblyzer voice encoder (~0.07s load time).",
    stack: [
      "Python",
      "Streamlit",
      "Flask",
      "Supabase",
      "dlib",
      "Scikit-learn (SVM)",
      "Resemblyzer",
      "Librosa",
      "Docker",
      "GitHub Actions",
      "Streamlit Cloud",
    ],
    highlights: [
      "Crowd False-Positive Elimination: Re-engineered the dlib face pipeline with 68-point facial landmark alignment, adaptive upsampling, 32×32 px minimum face filtering, per-photo deduplication, and a hard-gated 0.46 Euclidean distance threshold (0.04 ambiguity margin) with calibrated Confidence %—verified at 0 false positives across 86 non-enrolled faces in crowded classroom tests.",
      "Voice Authentication Pipeline: Implemented speaker identification using Librosa (16kHz resampling, silence splitting, short-clip guards) and Resemblyzer utterance embeddings matched via cosine similarity (0.65 threshold).",
      "Edge-Case & Runtime Hardening: Added single-class SVM fallback (Euclidean distance when < 2 students are enrolled), enforced 8-bit RGB image normalization, guarded against silent/empty audio clips, and resolved zero-enrollment and Streamlit element-key edge cases.",
      "Cloud, Docker & CI/CD: Deployed live on Streamlit Community Cloud with CPU-only PyTorch wheels, containerized with Docker (python:3.11-slim), and automated syntax CI checks + a 3-day Supabase keep-alive cron via GitHub Actions.",
    ],
    architecture: [
      {
        label: "Dual-Service Web Layer",
        detail:
          "Role-based Streamlit application for Teacher & Student portals paired with a Flask landing service, deployed on Streamlit Community Cloud with CPU-only PyTorch wheels.",
      },
      {
        label: "Hard-Gated Face Recognition",
        detail:
          "68-point dlib landmark alignment, adaptive upsampling, 32×32 px minimum face filtering, per-photo deduplication, and a 0.46 Euclidean distance gate with 0.04 ambiguity margin.",
      },
      {
        label: "Voice Authentication Pipeline",
        detail:
          "Librosa 16kHz resampling with silence splitting and short-clip guards, feeding a CPU-optimized Resemblyzer encoder (~0.07s load time) matched via 0.65 cosine similarity.",
      },
      {
        label: "Supabase JSONB & CI/CD",
        detail:
          "PostgreSQL JSONB embedding storage with bcrypt-hashed auth, containerized in Docker (python:3.11-slim), plus GitHub Actions syntax CI and 3-day Supabase keep-alive cron.",
      },
    ],
    outcomes: [
      "Verified 0 false positives across 86 non-enrolled crowd faces in classroom testing.",
      "Deployed live on Streamlit Community Cloud with automated Docker packaging and GitHub Actions CI/cron.",
    ],
    repoLinks: [
      {
        label: "Live Demo",
        url: "https://bioattend-live.streamlit.app/",
        kind: "live",
      },
      {
        label: "GitHub",
        url: "https://github.com/devnickverma/BioAttend",
        kind: "github",
      },
    ],
    screenshots: [
      {
        src: "/projects/bioAttend/01-home-screen.png",
        title: "Home Screen",
        caption: "BioAttend entry screen and role selection",
      },
      {
        src: "/projects/bioAttend/02-teacher-login.png",
        title: "Teacher Login",
        caption: "Authenticated Teacher portal sign-in",
      },
      {
        src: "/projects/bioAttend/03-student-dashboard.png",
        title: "Student Dashboard",
        caption: "Student attendance overview and enrolled subjects",
      },
      {
        src: "/projects/bioAttend/04-student-enroll-dialog.png",
        title: "Student Subject Enrollment",
        caption: "Join-code auto-enrollment dialog for students",
      },
      {
        src: "/projects/bioAttend/05-teacher-manage-subjects.png",
        title: "Manage Subjects",
        caption: "Teacher subject management and student roster view",
      },
      {
        src: "/projects/bioAttend/06-teacher-create-subject.png",
        title: "Create New Subject",
        caption: "Subject creation with unique join codes and sections",
      },
      {
        src: "/projects/bioAttend/07-ai-attendance-report.png",
        title: "AI Face Attendance Report (Confidence %)",
        caption: "Hard-gated dlib recognition report with calibrated Confidence %",
      },
      {
        src: "/projects/bioAttend/08-teacher-attendance-records.png",
        title: "Attendance Records",
        caption: "Real-time attendance logs and classroom analytics",
      },
    ],
  },
  {
    slug: "narrateit",
    title: "NarrateIt",
    category: "Multimodal Full-Stack SaaS Product",
    role: "Full-Stack & Applied AI Engineer",
    summary:
      "Converts PDF documents into 1080p narrated videos with asynchronous PostgreSQL job queues, Google OAuth 2.0, Gemini narration, and Deepgram TTS.",
    overview:
      "NarrateIt is a multimodal full-stack SaaS application engineered to transform static PDF documents into polished 1080p narrated videos. Built around a decoupled Next.js frontend and Python media-processing backend, it coordinates document parsing, AI script generation, neural voice synthesis, and FFmpeg video rendering through fault-tolerant background job queues.",
    stack: [
      "Next.js",
      "React",
      "Python",
      "PyMuPDF",
      "FFmpeg",
      "PostgreSQL",
      "Supabase",
      "Gemini API",
      "Deepgram TTS",
      "Google OAuth 2.0",
    ],
    highlights: [
      "Built a full-stack SaaS product that converts PDF documents into 1080p narrated videos using Next.js, React, Python services, PyMuPDF, and FFmpeg.",
      "Implemented Google OAuth 2.0 authentication, secure session persistence, private Supabase storage, and authenticated user workspace flows.",
      "Automated background processing with PostgreSQL job queues using FOR UPDATE SKIP LOCKED, integrating Gemini multimodal narration and Deepgram TTS.",
    ],
    architecture: [
      {
        label: "Frontend & Auth",
        detail:
          "Next.js App Router + React workspace with Google OAuth 2.0 sign-in, authenticated session persistence, and private per-user asset access.",
      },
      {
        label: "Job Queue & Workers",
        detail:
          "PostgreSQL-backed asynchronous queue using FOR UPDATE SKIP LOCKED to safely claim and process concurrent document-to-video jobs.",
      },
      {
        label: "AI & Media Pipeline",
        detail:
          "PyMuPDF page extraction -> Gemini multimodal narration scripting -> Deepgram TTS audio synthesis -> FFmpeg 1080p video composition stored in private Supabase buckets.",
      },
    ],
    outcomes: [
      "Eliminated manual slide narration and video editing by automating end-to-end PDF-to-1080p video generation.",
      "Ensured safe concurrent worker execution without duplicate job processing via PostgreSQL row-level locking.",
      "Protected user documents and rendered videos behind OAuth 2.0 sessions and private Supabase storage policies.",
    ],
    repoLinks: [
      {
        label: "GitHub",
        url: "https://github.com/devnickverma/NarrateIt",
        kind: "github",
      },
    ],
  },
  {
    slug: "nagarmitram",
    title: "NagarMitram",
    category: "Civic Engagement Platform",
    role: "Full-Stack & Database Engineer",
    summary:
      "Cross-platform civic issue reporting mobile app and Next.js management dashboard backed by PostgreSQL Row Level Security and Supabase.",
    overview:
      "NagarMitram bridges citizens and municipal teams through a React Native mobile application and a Next.js administrative dashboard. Designed for evidence-backed civic issue reporting, it enforces strict tenant and user permissions at the database layer while keeping issue status, votes, and comments synchronized in real time.",
    stack: [
      "React Native",
      "Next.js",
      "PostgreSQL",
      "Supabase",
      "Row Level Security",
    ],
    highlights: [
      "Developed a civic engagement platform with a React Native mobile app and Next.js management dashboard for issue reporting and status tracking.",
      "Designed normalized PostgreSQL schemas with Row Level Security policies and database triggers for issues, comments, votes, and workflow updates.",
      "Implemented private photo storage and real-time state synchronization through Supabase to support evidence-backed civic issue workflows.",
    ],
    architecture: [
      {
        label: "Client Surfaces",
        detail:
          "React Native mobile app for citizens to submit geo-tagged reports and Next.js dashboard for triaging, updating, and resolving civic issues.",
      },
      {
        label: "Database & Security",
        detail:
          "Normalized PostgreSQL schema with Row Level Security (RLS) policies and database triggers automating workflow transitions, vote counts, and audit updates.",
      },
      {
        label: "Storage & Sync",
        detail:
          "Private Supabase Storage buckets for photographic evidence paired with real-time state synchronization across mobile and web clients.",
      },
    ],
    outcomes: [
      "Enforced fine-grained data access directly inside PostgreSQL using Row Level Security policies.",
      "Delivered real-time visibility into issue lifecycle stages from citizen submission to municipal resolution.",
    ],
    repoLinks: [
      {
        label: "GitHub",
        url: "https://github.com/devnickverma/NagarMitram",
        kind: "github",
      },
    ],
    screenshots: [
      {
        src: "/projects/nagarmitram/admin-dashboard.jpg",
        title: "Admin Management Dashboard",
        caption: "Next.js management dashboard for civic issue triage and status updates",
      },
      {
        src: "/projects/nagarmitram/user-app-1.jpg",
        title: "User Mobile App — Screen 1",
        caption: "React Native citizen interface for reporting civic issues",
      },
      {
        src: "/projects/nagarmitram/user-app-2.jpg",
        title: "User Mobile App — Screen 2",
        caption: "Issue detail view and status tracking workflow",
      },
      {
        src: "/projects/nagarmitram/user-app-3.jpg",
        title: "User Mobile App — Screen 3",
        caption: "Community voting and evidence-backed issue feed",
      },
      {
        src: "/projects/nagarmitram/user-app-4.jpg",
        title: "User Mobile App — Screen 4",
        caption: "Real-time updates and citizen activity tracking",
      },
    ],
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    category: "Supervised ML Regression Pipeline",
    role: "Machine Learning Developer",
    summary:
      "End-to-end housing-price regression pipeline in Python with exploratory data analysis, feature preprocessing, and Scikit-learn evaluation.",
    overview:
      "A structured supervised machine learning pipeline built to model residential property prices from tabular housing features. The workflow emphasizes reproducible data cleaning, exploratory data analysis, feature preparation, and baseline linear regression evaluation.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    highlights: [
      "Built an end-to-end housing-price regression pipeline using Pandas, NumPy, and Scikit-learn, including preprocessing and exploratory data analysis.",
      "Trained and evaluated linear regression models, achieving an R² score of approximately 0.65 on the project dataset.",
    ],
    architecture: [
      {
        label: "Data Preprocessing & EDA",
        detail:
          "Data ingestion, missing-value handling, outlier inspection, and correlation visualization using Pandas, NumPy, and Matplotlib.",
      },
      {
        label: "Modeling & Evaluation",
        detail:
          "Train/test splitting and linear regression model training via Scikit-learn, evaluated with R² (~0.65) and residual diagnostics.",
      },
    ],
    outcomes: [
      "Established a clean, reproducible tabular regression baseline achieving an R² score of ~0.65.",
      "Documented feature relationships and error distributions through Matplotlib visualizations.",
    ],
    repoLinks: [
      {
        label: "GitHub",
        url: "https://github.com/devnickverma/House-Price-Prediction",
        kind: "github",
      },
    ],
    screenshots: [
      {
        src: "/projects/house-price-prediction/actual-vs-predicted.png",
        title: "Actual vs. Predicted Prices",
        caption: "Linear regression evaluation comparing actual vs. predicted housing prices",
      },
      {
        src: "/projects/house-price-prediction/area-vs-price.png",
        title: "Area vs. Price Scatter Plot",
        caption: "Exploratory analysis of property area against housing price",
      },
      {
        src: "/projects/house-price-prediction/correlation-heatmap.png",
        title: "Feature Correlation Heatmap",
        caption: "Correlation matrix across numerical housing features",
      },
      {
        src: "/projects/house-price-prediction/price-distribution.png",
        title: "Price Distribution",
        caption: "Distribution of target property prices across the dataset",
      },
    ],
  },
];
