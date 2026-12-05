export type CredentialSection = "achievements" | "certifications";

export interface CredentialMediaTab {
  label: string;
  src: string;
  title: string;
  caption: string;
}

export interface CredentialItem {
  slug:
    | "auria"
    | "technova"
    | "techxlr8"
    | "adobe-india-hackathon"
    | "tcs-ion"
    | "google-cloud-study-jam"
    | "mckinsey-forward"
    | "nvidia-anomaly-detection"
    | "nvidia-fundamentals-of-deep-learning";
  section: CredentialSection;
  badge: string;
  badgeTone: "honor" | "hackathon" | "cert";
  title: string;
  issuer: string;
  date: string;
  shortSummary: string;
  overview: string;
  highlights: string[];
  skills?: string[];
  credentialId?: string;
  previewSrc?: string;
  previewAlt: string;
  lightboxTitle: string;
  lightboxCaption: string;
  mediaTabs?: CredentialMediaTab[];
  verificationDetails: {
    label: string;
    value: string;
  }[];
  externalUrl?: string;
  externalUrlLabel?: string;
}

export const ALL_CREDENTIALS: CredentialItem[] = [
  // =========================================================================
  // HONORS & ACHIEVEMENTS (4)
  // =========================================================================
  {
    slug: "auria",
    section: "achievements",
    badge: "Honor",
    badgeTone: "honor",
    title: "AURIA 2025 – II Cooplearning Congress (Best Project Award)",
    issuer: "Florida Universitària (Catarroja, València, Spain)",
    date: "June 26, 2025",
    shortSummary:
      'Awarded Best Project ("Mejor Proyecto") for designing an end-to-end n8n smart automation workflow across an India–Spain student team.',
    overview:
      'Awarded Best Project ("Mejor Proyecto") at the II Cooplearning Congress (AURIA 2025) hosted by Florida Universitària in València, Spain. Our cross-border collaborative team of students from India (PIEMR) and Spain (Florida Universitària) designed and delivered "Global Collaborative Innovation: Smart Automations with n8n by Students from India and Spain."',
    highlights: [
      "Designed and implemented an end-to-end smart automation pipeline using n8n cloud workflows, AI agents, and structured output parsers.",
      "Collaborated across international time zones with Spanish engineering students to align requirements, architecture, and live demo delivery.",
      "Selected as the top project across participating teams at the II Cooplearning Congress.",
    ],
    skills: ["n8n", "Workflow Automation", "AI Agents", "Cross-Border Collaboration"],
    previewSrc: "/previews/auria-2025-preview.png",
    previewAlt: "AURIA 2025 Best Project Certificate issued to Nikhil Verma",
    lightboxTitle: "AURIA 2025 — Official Certificate",
    lightboxCaption:
      "AURIA 2025 – II Cooplearning Congress Best Project Certificate (Florida Universitària)",
    verificationDetails: [
      {
        label: "Issuing Institution",
        value: "Florida Universitària (Catarroja, València, Spain)",
      },
      { label: "Date Awarded", value: "June 26, 2025" },
      {
        label: "Project Title",
        value:
          "Global Collaborative Innovation: Smart Automations with n8n by Students from India and Spain",
      },
    ],
  },
  {
    slug: "technova",
    section: "achievements",
    badge: "Hackathon",
    badgeTone: "hackathon",
    title: "TechNova 2025 National Hackathon (Grand Finale Finalist)",
    issuer: "TechNova: Igniting Brilliance (Season 2) — Powered by ESSPL",
    date: "September 2025",
    shortSummary:
      "Qualified for the Round 3 Championship Grand Finale in Bhubaneswar with team The Maniacs.",
    overview:
      "Qualified as a Grand Finale Finalist (Round 3) in the TechNova 2025 (Season 2) national hackathon powered by ESSPL. Competing with team The Maniacs, we advanced through initial screening and prototype evaluations to earn our Ticket to Finale in Bhubaneswar.",
    highlights: [
      "Advanced to the national Round 3 Championship Grand Finale held in Bhubaneswar on September 10, 2025.",
      "Recognized by ESSPL evaluators for an innovative technical approach and strong problem-solving execution under hackathon constraints.",
      "Verified with both the official Ticket to Finale boarding pass and ESSPL Grand Finale qualification email.",
    ],
    skills: ["Rapid Prototyping", "Problem Solving", "System Design", "Team Pitching"],
    previewSrc: "/certificates/technova-boarding-pass.jpg",
    previewAlt:
      "TechNova 2025 Ticket to Finale Boarding Pass for Team The Maniacs",
    lightboxTitle: "TechNova 2025 — Ticket to Finale Boarding Pass",
    lightboxCaption:
      'Official "Ticket to Finale" Boarding Pass for Team The Maniacs — TechNova 2025 (Season 2)',
    mediaTabs: [
      {
        label: "Ticket to Finale",
        src: "/certificates/technova-boarding-pass.jpg",
        title: "TechNova 2025 — Ticket to Finale Boarding Pass",
        caption:
          'Official "Ticket to Finale" Boarding Pass for Team The Maniacs — TechNova 2025 (Season 2)',
      },
      {
        label: "ESSPL Qualification Email",
        src: "/certificates/technova-email.png",
        title: "TechNova 2025 — ESSPL Qualification Email",
        caption:
          "Official Grand Finale qualification email from ESSPL (Sept 3, 2025)",
      },
    ],
    verificationDetails: [
      {
        label: "Organizer",
        value: "TechNova: Igniting Brilliance (Season 2) — Powered by ESSPL",
      },
      { label: "Team Name", value: "The Maniacs" },
      { label: "Qualification Date", value: "September 3, 2025" },
      {
        label: "Grand Finale",
        value: "September 10, 2025 — Bhubaneswar",
      },
    ],
  },
  {
    slug: "techxlr8",
    section: "achievements",
    badge: "Hackathon",
    badgeTone: "hackathon",
    title: "TechXLR8 Hackathon – 2nd Position",
    issuer: "GDG on Campus PIEMR & AI Club PIEMR",
    date: "December 14–16, 2024",
    shortSummary:
      "Secured 2nd Position developing an intelligent software solution during the 3-day campus hackathon.",
    overview:
      "Secured 2nd Position at the TechXLR8 Hackathon organized jointly by Google Developer Group (GDG) on Campus PIEMR and AI Club PIEMR. Over three days (December 14–16, 2024), our team built and presented an intelligent software solution evaluated on technical depth, usability, and real-world impact.",
    highlights: [
      "Placed 2nd overall among competing engineering teams at PIEMR.",
      "Architected and delivered a working prototype under a 48-hour build-and-pitch schedule.",
      "Certified by GDG on Campus PIEMR & AI Club PIEMR.",
    ],
    skills: ["Hackathon Engineering", "Full-Stack Prototyping", "Applied AI"],
    previewSrc: "/certificates/techxlr8-2024.jpg",
    previewAlt: "TechXLR8 Hackathon 2nd Position Certificate",
    lightboxTitle: "TechXLR8 Hackathon — 2nd Position",
    lightboxCaption:
      "TechXLR8 Hackathon 2nd Position Certificate — GDG on Campus PIEMR & AI Club PIEMR (Dec 14–16, 2024)",
    verificationDetails: [
      {
        label: "Organizers",
        value: "GDG on Campus PIEMR & AI Club PIEMR",
      },
      { label: "Dates", value: "December 14–16, 2024" },
      { label: "Placement", value: "2nd Position" },
    ],
    externalUrl: "https://lnkd.in/p/d9GMwFPc",
    externalUrlLabel: "View LinkedIn Post",
  },
  {
    slug: "adobe-india-hackathon",
    section: "achievements",
    badge: "Hackathon",
    badgeTone: "hackathon",
    title: "Adobe India Hackathon 2025",
    issuer: "Adobe India",
    date: "2025",
    shortSummary:
      "Selected for Round 2 (Build and Connect Round) in the national Adobe India Hackathon.",
    overview:
      "Qualified for Round 2 (Build and Connect Round) of the Adobe India Hackathon 2025, advancing past the initial nationwide screening and problem-solving evaluation.",
    highlights: [
      "Selected for Round 2 (Build and Connect Round) among nationwide engineering participants.",
      "Demonstrated algorithmic thinking and product-building skills in competitive rounds.",
    ],
    skills: ["Problem Solving", "Algorithms", "Product Engineering"],
    previewSrc: "/certificates/adobe-india-hackathon-2025.jpg",
    previewAlt: "Adobe India Hackathon 2025 Round 2 Selection",
    lightboxTitle: "Adobe India Hackathon 2025",
    lightboxCaption:
      "Adobe India Hackathon 2025 — Round 2 (Build and Connect Round) Selection",
    verificationDetails: [
      { label: "Organizer", value: "Adobe India" },
      { label: "Stage Reached", value: "Round 2 — Build and Connect Round" },
      { label: "Year", value: "2025" },
    ],
    externalUrl: "https://lnkd.in/p/dzceGzP9",
    externalUrlLabel: "View LinkedIn Post",
  },

  // =========================================================================
  // LICENSES & CERTIFICATIONS (4)
  // =========================================================================
  {
    slug: "tcs-ion",
    section: "certifications",
    badge: "Certification",
    badgeTone: "cert",
    title: "TCS iON Career Edge – Young Professional",
    issuer: "TCS iON (Tata Consultancy Services)",
    date: "April 14, 2025 – May 15, 2025",
    shortSummary:
      "Completed TCS's career-readiness certification covering IT fundamentals, AI overview, and structured communication.",
    overview:
      "Completed the TCS iON Career Edge – Young Professional certification program by Tata Consultancy Services, covering IT foundational skills, an overview of Artificial Intelligence, structured business communication, presentation skills, and technical interview preparation.",
    highlights: [
      "Completed modules spanning IT Foundational Skills, Overview of Artificial Intelligence, and Career Guidance Framework.",
      "Practiced structured business communication, email etiquette, presentation delivery, and technical interview readiness.",
      "Issued with verifiable Credential ID 240640-28202680-1016.",
    ],
    skills: [
      "IT Foundational Skills",
      "AI Overview",
      "Business Communication",
      "Presentation Skills",
      "Career Framework",
    ],
    credentialId: "240640-28202680-1016",
    previewSrc: "/previews/tcs-ion-career-edge-preview.png",
    previewAlt:
      "TCS iON Career Edge – Young Professional Certificate issued to Nikhil Verma",
    lightboxTitle: "TCS iON Career Edge — Certificate",
    lightboxCaption:
      "TCS iON Career Edge – Young Professional Certificate (Credential ID: 240640-28202680-1016)",
    verificationDetails: [
      { label: "Issuer", value: "TCS iON (Tata Consultancy Services)" },
      { label: "Duration", value: "April 14, 2025 – May 15, 2025" },
      { label: "Credential ID", value: "240640-28202680-1016" },
    ],
  },
  {
    slug: "google-cloud-study-jam",
    section: "certifications",
    badge: "Certification",
    badgeTone: "cert",
    title: "Google Cloud Study Jam",
    issuer: "Google Developer Student Club (GDSC) – PIEMR",
    date: "September 5, 2023 – October 2, 2023",
    shortSummary:
      "Completed hands-on Google Cloud Platform infrastructure labs and developer workflows hosted by GDSC PIEMR.",
    overview:
      "Completed the hands-on Google Cloud Study Jam campaign hosted by the Google Developer Student Club (GDSC) at Prestige Institute of Engineering Management & Research (PIEMR), gaining practical experience with Google Cloud Platform fundamentals and cloud infrastructure labs.",
    highlights: [
      "Completed guided Google Cloud Platform labs covering core cloud compute, storage, and IAM workflows.",
      "Collaborated with peer developers during the month-long GDSC PIEMR cloud campaign.",
    ],
    skills: ["Google Cloud Platform", "Cloud Infrastructure", "Developer Workflows"],
    previewSrc: "/certificates/google-cloud-study-jam.png",
    previewAlt: "Google Cloud Study Jam Certificate issued to Nikhil Verma",
    lightboxTitle: "Google Cloud Study Jam — Certificate",
    lightboxCaption:
      "Google Cloud Study Jam Certificate — GDSC PIEMR (Sept 5 – Oct 2, 2023)",
    verificationDetails: [
      {
        label: "Issuer",
        value:
          "Google Developer Student Club (GDSC) – Prestige Institute of Engineering Management & Research (PIEMR)",
      },
      { label: "Duration", value: "September 5, 2023 – October 2, 2023" },
    ],
    externalUrl: "https://me-qr.com/eHNwpI9X",
    externalUrlLabel: "Verify Credential",
  },
  {
    slug: "mckinsey-forward",
    section: "certifications",
    badge: "Certification",
    badgeTone: "cert",
    title: "McKinsey.org Forward Program",
    issuer: "McKinsey & Company",
    date: "July 2025",
    shortSummary:
      "Completed McKinsey's structured problem-solving, adaptability, and digital leadership program.",
    overview:
      "Completed the McKinsey.org Forward Program, a selective learning journey focused on structured problem-solving, clear communication, adaptability, and practical digital fluency for early-career professionals.",
    highlights: [
      "Applied McKinsey-style structured problem framing and hypothesis-driven communication.",
      "Developed practical habits for cross-functional collaboration and continuous learning.",
    ],
    skills: ["Structured Problem Solving", "Communication", "Digital Leadership"],
    previewSrc: "/certificates/mckinsey-forward.jpg",
    previewAlt: "McKinsey.org Forward Program Certificate",
    lightboxTitle: "McKinsey.org Forward Program",
    lightboxCaption: "McKinsey.org Forward Program — McKinsey & Company (Jul 2025)",
    verificationDetails: [
      { label: "Issuer", value: "McKinsey & Company" },
      { label: "Completed", value: "July 2025" },
    ],
    externalUrl:
      "https://www.credly.com/badges/d129b1ad-c700-4344-bac3-3c6381eb9d0b/public_url",
    externalUrlLabel: "Verify Credential",
  },
  {
    slug: "nvidia-anomaly-detection",
    section: "certifications",
    badge: "Certification",
    badgeTone: "cert",
    title: "Applications of AI for Anomaly Detection",
    issuer: "NVIDIA",
    date: "April 9, 2025",
    shortSummary:
      "Completed NVIDIA Deep Learning Institute training on applying machine learning and deep learning to anomaly detection.",
    overview:
      "Completed NVIDIA's technical training on Applications of AI for Anomaly Detection, exploring supervised, unsupervised, and deep-learning approaches (such as autoencoders and tree-based models) to detect rare anomalies in high-dimensional datasets.",
    highlights: [
      "Evaluated supervised vs. unsupervised anomaly detection strategies on imbalanced datasets.",
      "Explored reconstruction-based deep learning models and precision-recall trade-offs for outlier detection.",
    ],
    skills: ["Anomaly Detection", "Applied AI", "Machine Learning", "Python"],
    credentialId: "cIqr8HWeTGWbznEn2aEFIA",
    previewSrc: "/previews/nvidia-anomaly-detection-preview.png",
    previewAlt: "NVIDIA Applications of AI for Anomaly Detection Certificate",
    lightboxTitle: "Applications of AI for Anomaly Detection",
    lightboxCaption: "Applications of AI for Anomaly Detection — NVIDIA (Apr 9, 2025)",
    verificationDetails: [
      { label: "Issuer", value: "NVIDIA" },
      { label: "Date Awarded", value: "April 9, 2025" },
      { label: "Credential ID", value: "cIqr8HWeTGWbznEn2aEFIA" },
    ],
    externalUrl:
      "https://learn.nvidia.com/certificates?id=cIqr8HWeTGWbznEn2aEFIA",
    externalUrlLabel: "Verify Credential",
  },
  {
    slug: "nvidia-fundamentals-of-deep-learning",
    section: "certifications",
    badge: "Certification",
    badgeTone: "cert",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute (NVIDIA)",
    date: "April 8, 2025",
    shortSummary:
      "Earned NVIDIA's Certificate of Competency in Fundamentals of Deep Learning through GPU-accelerated PyTorch and CNN labs.",
    overview:
      "Earned NVIDIA's Certificate of Competency in Fundamentals of Deep Learning by completing hands-on, GPU-accelerated training and skills-based coding assessments in modern deep learning workflows.",
    highlights: [
      "Trained and evaluated convolutional neural networks (CNNs) and sequential models using PyTorch on GPU-accelerated workflows.",
      "Applied transfer learning, pre-trained models, and data augmentation to solve computer vision classification tasks.",
      "Passed NVIDIA Deep Learning Institute's hands-on coding assessment (Credential ID: RvNV-FARSEmafmd7-n5xdA).",
    ],
    skills: [
      "PyTorch",
      "Convolutional Neural Networks (CNNs)",
      "Transfer Learning",
      "Data Augmentation",
      "Computer Vision",
      "Pre-trained & Sequential Models",
    ],
    credentialId: "RvNV-FARSEmafmd7-n5xdA",
    previewSrc: "/previews/nvidia-fundamentals-of-deep-learning-preview.png",
    previewAlt:
      "NVIDIA Deep Learning Institute Fundamentals of Deep Learning Certificate issued to Nikhil Verma",
    lightboxTitle: "Fundamentals of Deep Learning — NVIDIA DLI",
    lightboxCaption:
      "NVIDIA Deep Learning Institute Certificate of Competency (Credential ID: RvNV-FARSEmafmd7-n5xdA)",
    verificationDetails: [
      { label: "Issuer", value: "NVIDIA Deep Learning Institute (NVIDIA)" },
      { label: "Date Awarded", value: "April 8, 2025" },
      { label: "Credential ID", value: "RvNV-FARSEmafmd7-n5xdA" },
    ],
    externalUrl:
      "https://learn.nvidia.com/certificates?id=RvNV-FARSEmafmd7-n5xdA",
    externalUrlLabel: "Verify Credential",
  },
];

export const ACHIEVEMENTS = ALL_CREDENTIALS.filter(
  (c) => c.section === "achievements"
);

export const CERTIFICATIONS = ALL_CREDENTIALS.filter(
  (c) => c.section === "certifications"
);
