// Single source of truth for all portfolio content.
// Every app (and the terminal) renders from these exports — never hardcode
// contact details or project facts elsewhere.

export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  links: { linkedin: string; github: string };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  slug: string;
  kind: "hardware" | "software";
  name: string;
  description: string;
  tech: string[];
  github?: string;
  /** Hackathon project page on Devpost. */
  devpost?: string;
  emoji: string;
  color: string;
  highlight?: string;
  org?: string;
  role?: string;
  period?: string;
  /** Short, factual bullets for the project card. */
  details?: string[];
  /**
   * Presence of this block creates a /work/[slug] case study page.
   * Photos are picked up automatically from public/work/[slug]/ — see README.
   */
  caseStudy?: {
    location?: string;
    /**
     * Hardware: what I did (wording from the resume).
     * Software: how the system works, step by step.
     */
    contributions: string[];
    /** Finished, user-facing features (never list planned or partial work here). */
    features?: string[];
    /** Real problems hit while building it and how they were solved. */
    challenges?: {
      title: string;
      detail: string;
      /** Overrides the default "Issue NN" tag, for a card that isn't a problem and fix. */
      label?: string;
    }[];
    /** Number of figure slots to show; unfilled slots render as "photo pending". 0 hides figures. */
    photoSlots: number;
  };
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  emoji: string;
  date?: string;
}

export const SITE_URL = "https://portfolio-os-one-chi.vercel.app";

export const PROFILE: Profile = {
  name: "Murtaza Bootwala",
  title: "Computer Engineering @ Cal Poly '29",
  bio: "Hey, I'm Murtaza — a Computer Engineering student at Cal Poly SLO with a passion for building things, whether that's software, robots, or race car components. I love combining hardware and software to solve real problems, and I'm always working on something new.",
  email: "mbootwal@calpoly.edu",
  location: "San Luis Obispo, CA",
  links: {
    linkedin: "https://www.linkedin.com/in/murtazabootwala25",
    github: "https://github.com/durtymurty",
  },
};

/** "https://github.com/durtymurty" → "github.com/durtymurty" */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export const CONTACT_LINKS = [
  { icon: "✉️", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
  { icon: "💼", label: "LinkedIn", value: displayUrl(PROFILE.links.linkedin), href: PROFILE.links.linkedin, external: true },
  { icon: "🐙", label: "GitHub", value: displayUrl(PROFILE.links.github), href: PROFILE.links.github, external: true },
];

export const SKILLS: SkillGroup[] = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "HTML/CSS"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Flutter"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Tools", items: ["Git", "GitHub", "AWS", "VS Code"] },
  {
    category: "AI/ML",
    items: [
      "Python",
      "Computer Vision",
      "OpenCV",
      "YOLO",
      "Ollama",
      "Sentence Transformers",
      "LLM Evaluation",
      "Streamlit",
      "scikit-learn",
    ],
  },
  {
    category: "Engineering",
    items: [
      "CAD Modeling & Technical Drawings",
      "CNC Machine Operation",
      "Composite Fabrication",
      "Mechanical Fabrication & Assembly",
      "Design for Manufacturing",
      "Robotics Prototyping",
      "Failure Analysis",
      "SystemVerilog & Vivado (coursework)",
      "RISC-V Assembly (coursework)",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "fsae-carbon-chassis",
    kind: "hardware",
    name: "Formula SAE Carbon Chassis",
    description: "Manufacturing Formula SAE vehicle components on Cal Poly Racing's aero and chassis team — carbon layups, vacuum bagging, and assembly of the carbon chassis tub.",
    tech: ["Carbon Fiber", "Composite Layup", "Vacuum Bagging"],
    emoji: "🏎️",
    color: "#f97316",
    org: "Cal Poly Racing",
    role: "Aero & Chassis Team",
    period: "Sep 2025 – Present",
    details: [
      "Contributed to a 10–15% reduction in composite fabrication time through improved material handling",
      "Carbon layups, vacuum bagging, material prep, and post-processing with <2% rework rate",
      "Helped prep and assemble the carbon chassis tub",
    ],
    caseStudy: {
      location: "San Luis Obispo, CA",
      contributions: [
        "Assisted Aero & Chassis subgroups in manufacturing components for the Formula SAE vehicle, contributing to a 10–15% reduction in composite fabrication time through improved material handling",
        "Performed carbon layups, vacuum bagging, material preparation, and post-processing with <2% rework rate, ensuring quality and consistency in composite parts",
        "Assisted in prepping and assembling the carbon chassis tub with a focus on quality, accuracy, and structural performance",
        "Gained experience in composite fabrication workflows, safety procedures, and collaboration in a multidisciplinary engineering environment",
      ],
      photoSlots: 3,
    },
  },
  {
    slug: "frc-robot-fabrication",
    kind: "hardware",
    name: "FRC Robot Fabrication",
    description: "Led the fabrication team for FRC Team 2976 Spartabots, taking custom competition robot parts from CAD models to CNC-machined components.",
    tech: ["CAD Modeling", "Onshape", "CNC Operation", "Robotics"],
    emoji: "🤖",
    color: "#3fb950",
    highlight: "Fabrication Lead — team of 10",
    org: "FRC Team 2976, Spartabots",
    role: "Fabrication Lead",
    period: "Aug 2023 – Jun 2024",
    details: [
      "Guided a team of 10 through fabrication tasks built to strict specifications",
      "Designed CAD models and translated them into machine-operable instructions",
      "Operated CNC machinery to turn raw material into precise components",
    ],
    caseStudy: {
      location: "Sammamish, WA",
      contributions: [
        "Guided a team of 10 members through detailed robotics fabrication tasks, ensuring all parts met strict specifications under competition deadlines",
        "Designed and generated CAD models, translating design concepts into machine-operable instructions",
        "Designed and contributed to the full CAD model of the competition robot in Onshape, focused on creating a functional, manufacturable system integrating mechanical, structural, and game-specific mechanisms",
        "The robot's design included a multi-jointed arm system for object manipulation, the drivetrain layout, and component placement optimized for balance, strength, and efficiency",
        "Iterated on designs with teammates, ensured compatibility between subsystems, and translated concepts into precise, build-ready models",
        "Operated CNC machinery and oversaw the transformation of raw materials into precise components",
        "Managed workflow and quality assurance processes while promoting strong communication throughout the team",
        "Troubleshot fabrication challenges in real time, minimizing delays and maintaining productivity",
      ],
      photoSlots: 3,
    },
  },
  {
    slug: "sakkas-poster",
    kind: "software",
    name: "Sakkas Poster",
    description: "Full-stack app that fully automates social media posting for Sakkas Store, a fashion brand — from a product URL to a carousel post on Facebook and Instagram.",
    tech: ["Next.js", "Supabase", "Postgres", "pg_cron", "Shopify Admin API", "Meta Graph API", "Claude API", "Telegram Bot API", "Vercel"],
    emoji: "📣",
    color: "#ec4899",
    highlight: "Live — posting to the store's Facebook and Instagram",
    org: "Sakkas Store",
    details: [
      "Turns a Shopify product URL into a Facebook and Instagram carousel post, published now or scheduled",
      "Generates on-brand captions with Claude in a fixed description, product link, hashtags format",
      "Rebuilt scheduling on Supabase pg_cron after GitHub Actions cron proved unreliable in production",
    ],
    caseStudy: {
      contributions: [
        "Takes a Shopify product URL and fetches all of the product's photos through the Shopify Admin API",
        "Processes every photo into a consistent 4:5 ratio",
        "Generates an on-brand caption with Claude (Anthropic API) in a fixed format: description, then product link, then hashtags",
        "Posts or schedules a carousel simultaneously to Facebook and Instagram through the Meta Graph API",
        "Stores the scheduling queue, post history, and images in Supabase (Postgres)",
        "Runs a custom Supabase pg_cron scheduler every minute, since Instagram has no native scheduling API",
        "Sends live-post notifications through the Telegram Bot API",
      ],
      challenges: [
        {
          title: "Shopify retired its auth flow mid-project",
          detail: "Shopify retired its old auth flow partway through the project, so the app was migrated to a client-credentials grant.",
        },
        {
          title: "Meta changed its app permission flow",
          detail: "Meta changed its app permission flow, so Instagram publish permissions had to be obtained through the Facebook Login path.",
        },
        {
          title: "GitHub Actions cron was unreliable in production",
          detail: "The first scheduler ran on GitHub Actions cron, which managed only about 8 runs over several weeks. The scheduler was rebuilt on Supabase pg_cron, running every minute.",
        },
        {
          title: "Failures nobody noticed",
          detail: "A post failed on Instagram and went unseen for hours, because the alert fired only once. An hourly Telegram reminder now repeats for any post still failed or only partly posted, with a stop-reminding option for posts deliberately left half-posted, and Instagram's media-not-ready error retries with backoff.",
        },
        {
          title: "A silent three-day outage",
          detail: "A third-party database auth bug broke every query for three days, with no alert possible. The app gained a fallback, an hourly outage alert, and a hold on posts more than three hours overdue rather than publishing them in a burst, plus an external GitHub Actions monitor — which dropped most of its scheduled runs, about 22 of roughly 86 expected, so it is a backstop rather than hourly coverage.",
        },
        {
          title: "A full-app audit",
          detail: "A pass over the whole app found four bugs: a daylight-saving offset error, posts stuck in publishing, Post now retries stranding a post, and tight serverless timing. All four are fixed, and the test suite grew past 100 tests.",
        },
      ],
      photoSlots: 0,
    },
  },
  {
    slug: "sakkas-inven-app",
    kind: "software",
    name: "sakkas-inven-app",
    description: "QR-code warehouse inventory system for Sakkas Store, built to replace a manual process where workers searched aisles using handwritten labels and pen-marked quantities.",
    tech: ["Next.js", "Postgres", "Neon", "html5-qrcode", "qrcode", "Vercel"],
    emoji: "📦",
    color: "#8b5cf6",
    org: "Sakkas Store",
    details: [
      "Each box's QR code points to a database ID, so a scan shows live contents, location, and quantity",
      "Picking an item decrements its quantity through an API route; at zero it's removed from the box",
      "Camera scanning, bulk A4 label printing, a searchable catalog, and per-box activity history",
    ],
    caseStudy: {
      contributions: [
        "Each physical box gets a QR code that's just a pointer to a database ID",
        "Scanning a box queries Postgres live and shows its current contents, location, and quantity — so it's always accurate, regardless of who last picked from it",
        "Picking an item decrements its quantity through an API route; when the quantity hits zero, the item is removed from the box",
        "Users pick their name and enter a PIN on a sign-in screen, and that name is recorded against their activity",
      ],
      features: [
        "Camera-based QR scanning with double-scan protection and a manual fallback",
        "Box create, read, update, and delete, with location tracking",
        "Bulk A4 label-sheet printing with duplicate-ID prevention",
        "Live, searchable catalog backed by debounced database queries",
        "Per-box activity history",
      ],
      photoSlots: 0,
    },
  },
  {
    slug: "meetingtax",
    kind: "software",
    name: "MeetingTax",
    description: "Full-stack B2B SaaS app that calculates the real-time dollar cost of meetings based on attendee salaries.",
    tech: ["Next.js", "AWS DynamoDB", "Claude API", "Vercel"],
    github: "https://github.com/durtymurty/meetingtax",
    devpost: "https://devpost.com/software/meetingtax",
    emoji: "⏱️",
    color: "#14b8a6",
    highlight: "Built for H0: Hack the Zero Stack (Amazon & Vercel)",
    details: [
      "AWS DynamoDB for live data",
      "AI-generated cost insights with Claude Haiku",
      "Built and deployed on Vercel",
    ],
  },
  {
    slug: "ai-code-reviewer",
    kind: "software",
    name: "AI Code Reviewer",
    description: "AI-powered code review tool built with Next.js and Claude Sonnet. Detects bugs, security vulnerabilities, and performance issues with severity ratings.",
    tech: ["Next.js", "TypeScript", "Claude API", "Tailwind CSS"],
    github: "https://github.com/durtymurty/ai-code-reviewer",
    emoji: "🔍",
    color: "#58a6ff",
  },
  {
    slug: "foodspect",
    kind: "software",
    name: "FoodSpect App",
    description: "Mobile app built with Flutter that helps people with food allergies make safe dietary choices. Features a UPC barcode scanner and allergy profile matching.",
    tech: ["Flutter", "Dart", "Open Food Facts API"],
    github: "https://github.com/kridos/WaForgeHackathon",
    devpost: "https://devpost.com/software/foodspect-app",
    emoji: "🍎",
    color: "#3fb950",
    highlight: "2nd place — WAForge Hackathon",
  },
  {
    slug: "llm-eval",
    kind: "software",
    name: "LLM Evaluation Framework",
    description: "Local framework for evaluating and comparing LLMs using semantic similarity scoring, LLM-as-judge, and hallucination detection. Supports multi-model comparison with a live Streamlit dashboard.",
    tech: ["Python", "Ollama", "Sentence Transformers", "Streamlit", "scikit-learn"],
    github: "https://github.com/durtymurty/llm-eval",
    emoji: "🧠",
    color: "#a78bfa",
  },
  {
    slug: "portfolio-os",
    kind: "software",
    name: "Dev Portfolio OS",
    description: "This portfolio! A desktop-OS experience with a custom window manager, taskbar, and a dozen apps.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/durtymurty/portfolio-os",
    emoji: "🖥️",
    color: "#f97316",
  },
  {
    slug: "cone-lane-detection",
    kind: "software",
    name: "Cone and Lane Detection",
    description: "Detects traffic cones and lane lines in driving video, using a custom-trained YOLO model for cones and classical OpenCV for lanes.",
    tech: ["Python", "OpenCV", "YOLOv8 (Ultralytics)", "Roboflow", "Google Colab"],
    emoji: "🚦",
    color: "#0ea5e9",
    highlight: "Completed",
    details: [
      "Trained a custom YOLOv8 cone detector on a ~13k-image street-scene dataset in Google Colab",
      "Built a lane-line pipeline with Canny edges, a road mask, and Hough lines, plus smoothing",
      "One script runs both, with per-clip presets that toggle lanes and cones",
    ],
    caseStudy: {
      contributions: [
        "Every frame is resized to 1280×720 before processing",
        "Lane detection converts the frame to grayscale, applies a Gaussian blur, and runs Canny edge detection",
        "A polygon road mask keeps only the road area, and a probabilistic Hough transform finds line segments inside it",
        "A slope filter drops near-horizontal lines, and the remaining segments are averaged by slope sign into one left and one right lane line",
        "Each lane line is smoothed against the previous frame, and dropped after 10 frames without a detection",
        "Cone detection runs the custom YOLOv8 model, drawing labeled boxes at a 0.25 confidence threshold",
      ],
      challenges: [
        {
          title: "The stock model didn't know cones",
          detail: "The stock YOLO model misidentified cones as other objects, so the project moved to a custom-trained detector.",
        },
        {
          title: "Close-up training images, full-screen boxes",
          detail: "A first custom model trained only on close-up cone images drew full-screen false boxes, so it was retrained on a street-scene dataset.",
        },
        {
          title: "Colab kept disconnecting",
          detail: "Free Colab sessions kept disconnecting mid-training, so checkpoints were saved to Google Drive and training resumed from them.",
        },
        {
          title: "One setting didn't fit both clips",
          detail: "Lane detection failed on the street clip while cones gave false positives on the highway clip, so the script gained per-clip presets that toggle lanes and cones.",
        },
        {
          title: "Lines crossing at the horizon",
          detail: "On a second highway clip the lane lines crossed at the horizon, until the road mask and settings were adjusted.",
        },
        {
          label: "Note",
          title: "Known limitations",
          detail: "It misses far-away cones, needs per-clip tuning, and the smoothing adds a little lag.",
        },
      ],
      photoSlots: 6,
    },
  },
];

export const EDUCATION: Education[] = [
  { school: "Cal Poly SLO", degree: "B.S. Computer Engineering", period: "2025 – 2029" },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "AI Training Data Engineer (Contract)",
    company: "Handshake AI",
    period: "Apr 2026 – Nov 2026",
    bullets: [
      "Authored terminal-based benchmark tasks for evaluating AI coding agents, including an ML data-preprocessing task refined over five design iterations",
      "Wrote adversarial research prompts designed to find the limits of frontier AI models",
      "Annotated and evaluated visual training data, including image question-answer pairs, video captions, and image-quality ratings",
    ],
  },
  {
    role: "Aero & Chassis Team",
    company: "Cal Poly Racing",
    period: "Sep 2025 – Present",
    bullets: [
      "Assisted Aero & Chassis subgroups in manufacturing Formula SAE components, contributing to a 10–15% reduction in composite fabrication time through improved material handling",
      "Performed carbon layups, vacuum bagging, material preparation, and post-processing with <2% rework rate",
      "Assisted in prepping and assembling the carbon chassis tub with a focus on quality, accuracy, and structural performance",
    ],
  },
  {
    role: "Fabrication Lead",
    company: "FRC Team 2976, Spartabots",
    period: "Aug 2023 – Jun 2024",
    bullets: [
      "Guided a team of 10 members through detailed robotics fabrication tasks, ensuring all parts met strict specifications under competition deadlines",
      "Designed and generated CAD models, translating design concepts into machine-operable instructions",
      "Operated CNC machinery and oversaw the transformation of raw materials into precise components",
    ],
  },
  {
    role: "Swim Instructor",
    company: "YMCA of Seattle",
    period: "Jun 2023 – Sep 2025",
    bullets: [
      "Deliver tailored swim lessons to students across age groups and skill levels",
      "Monitor class safety and intervene promptly in emergency situations",
      "Assess individual progress and coordinate lesson plans with colleagues",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", emoji: "☁️", date: "Aug 2025" },
  { name: "Harvard AI Bootcamp", issuer: "Harvard University", emoji: "🎓", date: "Dec 2023" },
  { name: "Networking Basics", issuer: "Cisco", emoji: "🌐", date: "Mar 2025" },
  { name: "Building with the Claude API", issuer: "Anthropic", emoji: "🤖" },
  { name: "AI Fundamentals", issuer: "Various", emoji: "🧠" },
];
