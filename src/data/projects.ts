export interface ProjectRepoLink {
  label: string;
  url: string;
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
        label: "GitHub Repo",
        url: "https://github.com/devnickverma/Narrate_It",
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
        label: "User App",
        url: "https://github.com/devnickverma/NagarMitram_UserApp",
      },
      {
        label: "Dashboard",
        url: "https://github.com/devnickverma/NagarMitram__Dashboard",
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
        label: "GitHub Repo",
        url: "https://github.com/devnickverma/House-Price-Prediction",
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
  {
    slug: "bioattend",
    title: "BioAttend",
    category: "AI-Powered Multi-Biometric Attendance System",
    role: "Full-Stack & Applied AI Engineer",
    summary:
      "An AI-powered attendance management system combining facial recognition (dlib + SVM) and speaker voice recognition (Resemblyzer + Librosa) with a Streamlit portal, Flask landing page, and Supabase backend.",
    overview:
      "Built an intelligent attendance management platform that automates classroom attendance tracking using dual biometric verification (face and voice recognition). Architected as two modular services: a Streamlit web portal for teachers and students, and a Flask-based informational landing page configured for serverless deployment.",
    stack: [
      "Python",
      "Streamlit",
      "Flask",
      "Supabase",
      "dlib",
      "face_recognition",
      "Scikit-learn (SVM)",
      "Resemblyzer",
      "Librosa",
      "bcrypt",
    ],
    highlights: [
      "Face Recognition Pipeline: Implemented frontal face detection and 128-dimensional facial embedding generation via dlib and face_recognition, paired with a Scikit-learn SVM classifier trained on student embeddings for automated identification.",
      "Voice Recognition Pipeline: Built an alternative speaker-identification pipeline using Librosa (16kHz audio preprocessing) and Resemblyzer voice embeddings matched via distance metrics with a configurable threshold (0.65).",
      "Role-Based Teacher & Student Portals: Built subject creation with unique codes/sections, join-code auto-enrollment, photo training management, multi-biometric attendance marking, and real-time attendance analytics.",
      "Database & Security: Designed normalized Supabase PostgreSQL tables (teachers, students, subjects, attendance_logs, student_subject_enrollment) storing biometric embedding vectors alongside bcrypt-hashed authentication and role-based access control.",
    ],
    architecture: [
      {
        label: "Dual-Service Web Layer",
        detail:
          "Modular Streamlit application serving interactive teacher/student portals paired with a Flask informational landing page configured for serverless deployment.",
      },
      {
        label: "Facial Recognition Pipeline",
        detail:
          "Frontal face detection and 128-d embedding extraction via dlib and face_recognition, classified using a Scikit-learn SVM trained on enrolled student embeddings.",
      },
      {
        label: "Speaker Voice Recognition",
        detail:
          "16kHz audio preprocessing in Librosa combined with Resemblyzer speaker embeddings matched against enrolled voiceprints using a configurable 0.65 distance threshold.",
      },
      {
        label: "Supabase PostgreSQL & Auth",
        detail:
          "Normalized tables (teachers, students, subjects, attendance_logs, student_subject_enrollment) storing biometric vectors alongside bcrypt-hashed credentials and role-based access control.",
      },
    ],
    outcomes: [
      "Automated multi-biometric classroom attendance verification across both facial and voice modalities.",
      "Streamlined onboarding with join-code auto-enrollment, subject management, and real-time attendance analytics.",
    ],
    repoLinks: [
      {
        label: "GitHub Repo",
        url: "https://github.com/devnickverma/BioAttend",
      },
    ],
    screenshots: [],
  },
];
