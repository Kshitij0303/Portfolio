/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *
 *  Edit text here and the whole site updates. No other file holds content.
 *
 *  TODO convention
 *  ---------------
 *  Any value created with todo("...") is a gap I could not fill without
 *  inventing something. In `npm run dev` it shows as a dashed yellow
 *  "TODO" badge so you can find it; in production it is hidden.
 *  Replace each todo("...") with real text (a plain string) when you have it.
 *  Search this file for "todo(" to see everything still missing.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { todo, type Text } from "@/lib/todo";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type LinkItem = { label: string; href: string };

export type Screenshot = { src: string; alt: string; caption?: string; width: number; height: number };

export type ArchitectureTier = {
  /** Short label for the layer, e.g. "Client" */
  label: string;
  nodes: { title: string; detail?: string }[];
};

export type CaseStudy = {
  problem: Text[];
  role: Text[];
  architecture: { caption: Text; tiers: ArchitectureTier[] };
  /** What each technology does in this project. */
  techChoices: { tech: string; use: Text }[];
  challenges: { title: string; body: Text }[];
  outcome: Text[];
  screenshots: Screenshot[];
};

export type Project = {
  slug: string;
  title: string;
  /** One line shown on cards */
  tagline: string;
  status: "Live" | "In progress" | "Completed" | null;
  /** Used by the filter buttons above the project list */
  categories: ("Web" | "Mobile" | "AI/ML")[];
  /** Image shown on the project card (optional) */
  cover?: Screenshot;
  /** Context line, e.g. "Final-year project" */
  context?: Text;
  stack: string[];
  code?: Text;
  live?: Text;
  /** Projects with a case study get their own page at /projects/[slug] */
  caseStudy?: CaseStudy;
};

/* ------------------------------------------------------------------ */
/*  Person & links                                                     */
/* ------------------------------------------------------------------ */

export const person = {
  name: "Kshitij Tungar",
  firstName: "Kshitij",
  role: "Software Engineer (AI/ML)",
  lookingFor: "Intern or fresher roles in software engineering and AI/ML",
  location: "Pune, India",
  /** Line under your name in the hero */
  heroSub:
    "I'm a final-year Computer Science student in Pune. I build full-stack web and mobile apps, and I worked on computer vision during my research internship at COEP.",
  photo: {
    src: "/images/kshitij.jpg",
    alt: "Portrait of Kshitij Tungar in a navy polo shirt, arms crossed",
    width: 960,
    height: 1280,
  },
};

export const links = {
  email: "kshitijtungar921@gmail.com",
  github: "https://github.com/Kshitij0303",
  linkedin: "https://in.linkedin.com/in/kshitij-tungar-82506b25b",
  /** To update: replace /public/resume.pdf with the new file (keep the name). */
  resume: "/resume.pdf",
};

/**
 * Full public address of the site, used for SEO tags, the sitemap and the
 * link preview (WhatsApp, LinkedIn...). If you add a custom domain, change it
 * here (or set NEXT_PUBLIC_SITE_URL in Vercel).
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-kshitijtungar.vercel.app";

export const seo = {
  title: "Kshitij Tungar | Software Engineer",
  description:
    "Kshitij Tungar is a final-year B.Tech CSE student in Pune. See his projects (SecureSphere, TextileAI Pro, Grromio, ScholarAI), experience and resume.",
};

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    "I'm a final-year Computer Science student at Pimpri Chinchwad University in Pune. I like building projects from start to finish: the database, the API, and the screens people actually use.",
    "A few things I've built: SecureSphere, a website security scanner (my final-year project); TextileAI Pro, a fabric inspection app from my internship at COEP; Grromio, a salon booking platform with a web and a mobile app; and a Shopify store for a poster brand as a freelance project.",
    "Right now I'm looking for software engineering or AI/ML internships and fresher roles.",
    todo("Optional: a line about what you want to work on next, or what you do outside code"),
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Studying", value: "B.Tech CSE, Semester VIII" },
    { label: "I build", value: "Web apps, mobile apps, ML projects" },
    { label: "Open to", value: "Internships and fresher roles" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    role: "AI/ML Researcher Developer Intern",
    org: "R&D (ENTC), COEP Technological University",
    location: "Pune",
    period: "Jun – Sep 2026",
    summary: "Built TextileAI Pro, an app that inspects fabric from a photo.",
    points: [
      "Built a computer-vision pipeline that estimates colour, weave pattern, fabric type and yarn density from a photo, and finds holes, stains, snags and blemishes.",
      "Trained a fabric-type classifier on OpenCLIP image embeddings (TextileClass-7, 7 types) and measured it on a held-out test split.",
      "Scored defects with the ASTM D5430 4-point system and generated PDF and CSV inspection reports, including a batch mode for fabric rolls.",
    ],
    projectSlug: "textileai-pro",
  },
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */

export const education = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Pimpri Chinchwad University",
    location: "Pune",
    period: "2023 – 2027",
    detail: "Currently in Semester VIII (2026–27)",
    score: { label: "SGPA (Semester VII)", value: "8.46" },
  },
  // Add earlier schooling here if you want it shown, e.g.:
  // { degree: "HSC (Class XII)", school: "…", location: "…", period: "…", detail: "", score: { label: "Percentage", value: "…" } },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "Dart"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "React", "Tailwind CSS", "Responsive design (Flexbox, Grid)"] },
  { group: "Backend", items: ["FastAPI", "Django", "REST APIs"] },
  { group: "Databases", items: ["SQL", "PostgreSQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "Docker", "Vercel"] },
];

/**
 * Which projects use each skill (project slugs). Clicking a skill on the site
 * shows these projects. Every skill above should have an entry here.
 */
const all = ["securesphere", "textileai-pro", "grromio", "scholar-ai", "posterleague"];
export const skillUsage: Record<string, string[]> = {
  Python: ["securesphere", "textileai-pro", "grromio", "scholar-ai", "posterleague"],
  JavaScript: ["securesphere", "grromio", "posterleague"],
  Dart: ["scholar-ai"],
  HTML5: ["securesphere", "grromio", "posterleague"],
  CSS3: ["securesphere", "grromio", "posterleague"],
  React: ["securesphere", "grromio"],
  "Tailwind CSS": ["securesphere", "grromio"],
  "Responsive design (Flexbox, Grid)": ["securesphere", "grromio", "posterleague"],
  FastAPI: ["securesphere", "scholar-ai"],
  Django: ["grromio"],
  "REST APIs": ["securesphere", "grromio", "scholar-ai"],
  SQL: ["grromio", "scholar-ai"],
  PostgreSQL: ["grromio"],
  MongoDB: ["securesphere"],
  Git: all,
  Docker: ["securesphere"],
  Vercel: ["securesphere", "grromio"],
};

/**
 * Found in your repos but NOT yet confirmed by you.
 * Shown only in `npm run dev` (as TODO chips). Move any you're comfortable
 * being asked about in an interview into `skills` above, then delete it here.
 */
export const skillsToConfirm: { group: string; items: string[]; seenIn: string }[] = [
  { group: "Languages", items: ["TypeScript"], seenIn: "Grromio mobile app (TSX)" },
  { group: "Frontend & mobile", items: ["Flutter", "React Native (Expo)", "Vite", "Streamlit", "Shopify Liquid"], seenIn: "ScholarAI, Grromio, TextileAI Pro, PosterLeague" },
  { group: "Backend", items: ["Django REST Framework", "JWT auth", "SQLAlchemy"], seenIn: "Grromio, ScholarAI, SecureSphere" },
  { group: "Databases & storage", items: ["SQLite", "Supabase", "AWS S3 / Cloudflare R2"], seenIn: "Grromio, ScholarAI" },
  { group: "AI / ML", items: ["OpenCV", "scikit-learn", "PyTorch", "OpenCLIP", "NumPy", "pandas", "LLM APIs (Anthropic, Groq)", "Ollama", "Embeddings / RAG"], seenIn: "TextileAI Pro, Grromio, SecureSphere, ScholarAI" },
  { group: "Security", items: ["TLS / certificate analysis (sslyze)", "Security headers", "bcrypt password hashing", "SSRF protection"], seenIn: "SecureSphere" },
  { group: "Testing & DevOps", items: ["pytest", "Playwright", "Render", "Railway"], seenIn: "SecureSphere, TextileAI Pro, Grromio" },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/*  The first three are shown as large cards with case-study pages.    */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  /* ───────────────────────── SecureSphere ───────────────────────── */
  {
    slug: "securesphere",
    title: "SecureSphere",
    tagline:
      "Scans a website's HTTPS setup, explains each problem in plain English with a fix, and emails you if a site you monitor gets worse.",
    status: "Live",
    context: "Final-year team project. I built the whole thing.",
    stack: ["React", "Tailwind CSS", "Vite", "FastAPI", "MongoDB", "sslyze", "Docker"],
    categories: ["Web"],
    cover: {
      src: "/projects/securesphere/home.webp",
      alt: "SecureSphere home page: headline 'Know if your website's HTTPS setup is safe' next to a sample scan result with grade B",
      width: 1440,
      height: 900,
    },
    code: "https://github.com/Kshitij0303/securesphere",
    live: "https://securesphere-psi.vercel.app",
    caseStudy: {
      problem: [
        "A website's HTTPS setup can fail in many quiet ways: an expiring certificate, old TLS versions, weak ciphers, missing security headers, insecure cookies, a missing HTTP-to-HTTPS redirect. Existing scanners report these as raw codes and grades that are hard to act on.",
        "SecureSphere scans a site, explains each problem in plain English with a concrete fix, and keeps checking sites you monitor so you hear about regressions by email.",
      ],
      role: [
        "Final-year team project. I built the whole project: the Python scanner and scoring rules, the FastAPI + MongoDB API, the React website, the tests and the deployment.",
      ],
      architecture: {
        caption: "A scan request flows from the React site to the API, which runs the scanner against the target and stores results and monitoring state in MongoDB.",
        tiers: [
          { label: "Client", nodes: [{ title: "React website", detail: "Vite · Tailwind · Recharts · PDF export" }] },
          {
            label: "API",
            nodes: [
              { title: "FastAPI", detail: "Auth · Scans · Monitor · Alerts" },
              { title: "Scheduler", detail: "APScheduler nightly re-scans" },
              { title: "AI assistant", detail: "LLM help (Anthropic or Groq)" },
            ],
          },
          {
            label: "Scanner",
            nodes: [
              { title: "TLS & certificate", detail: "sslyze · versions · ciphers · known vulns" },
              { title: "HTTP & DNS", detail: "Headers · cookies · redirects · DNS" },
              { title: "Score & explain", detail: "Rules → plain-English fixes" },
            ],
          },
          {
            label: "Data & delivery",
            nodes: [
              { title: "MongoDB", detail: "Motor (async) · Atlas" },
              { title: "Email alerts", detail: "SMTP" },
            ],
          },
        ],
      },
      techChoices: [
        { tech: "Python + sslyze", use: "TLS connection testing: protocol versions, cipher suites, certificate chain and known TLS vulnerabilities." },
        { tech: "FastAPI + Motor", use: "Async API for accounts, scans, monitoring, alerts and the assistant, with an async MongoDB driver." },
        { tech: "MongoDB (Atlas)", use: "Stores users, scan results, monitored sites and alerts." },
        { tech: "APScheduler", use: "Runs the nightly re-scan of monitored sites and triggers email alerts." },
        { tech: "React 19 + Vite + Tailwind", use: "The website: scan form, findings, history charts (Recharts) and PDF reports (jsPDF)." },
        { tech: "pytest + Playwright", use: "Unit and API tests for the scanner and every endpoint; end-to-end tests for auth, scanning, responsive layout and cold starts." },
        { tech: "Docker, Vercel, Render", use: "docker compose for local runs; website on Vercel, API on Render, database on MongoDB Atlas." },
      ],
      challenges: [
        {
          title: "Stopping misuse of the scanner",
          body: "A service that connects to any address a user types can be pointed at internal networks. Scans only reach public addresses: the IP is resolved and checked once, and every connection is pinned to that IP, which blocks DNS-rebinding tricks.",
        },
        {
          title: "Testing that results are correct",
          body: "Accuracy tests scan badssl.com hosts whose problems are known in advance (expired certificate, wrong host, self-signed, untrusted root, TLS 1.0/1.1, RC4, no HTTPS redirect) and check the scanner reports exactly that.",
        },
        {
          title: "Account security",
          body: "Passwords are hashed with bcrypt. Reset and confirmation links are single-use and expire, and only their hash is stored. Logins lock after repeated failures per email and per IP, and a password change ends all other sessions.",
        },
        {
          title: "Working on free hosting",
          body: "Render's free plan sleeps when idle, so the API cold-starts. A dedicated end-to-end test covers the cold-start path. The nightly monitoring job needs an always-on plan or an external scheduled trigger.",
        },
      ],
      outcome: [
        "Deployed and live: website on Vercel, API on Render, database on MongoDB Atlas.",
        "The API and website send the same security headers SecureSphere checks for.",
        todo("Add a real outcome if you have one: grade/marks, demo feedback, number of test cases, or users"),
      ],
      screenshots: [
        {
          src: "/projects/securesphere/home.webp",
          alt: "SecureSphere home page with the scan button and a sample result card",
          caption: "Home page of the live site.",
          width: 1440,
          height: 900,
        },
      ],
    },
  },

  /* ───────────────────────── TextileAI Pro ───────────────────────── */
  {
    slug: "textileai-pro",
    title: "TextileAI Pro",
    tagline:
      "Upload a photo of fabric and it finds the colour, weave, fabric type and visible defects, then creates a PDF inspection report.",
    status: "Completed",
    context: "Research internship at R&D (ENTC), COEP Technological University",
    stack: ["Python", "Streamlit", "OpenCV", "scikit-image", "scikit-learn", "PyTorch", "OpenCLIP", "ReportLab"],
    categories: ["AI/ML"],
    code: "https://github.com/Kshitij0303/Textile_ai",
    live: todo("Add a demo link if the app is deployed (e.g. Streamlit Community Cloud)"),
    caseStudy: {
      problem: [
        "Fabric inspection is mostly done by eye. A quick, repeatable first pass from a photo (what fabric is this, how dense is the weave, where are the defects and how serious are they) saves an inspector time and gives a consistent record.",
        "TextileAI Pro takes a fabric photo, or a batch along a roll, and produces an inspection report with defects marked and scored on the industry ASTM D5430 4-point table.",
      ],
      role: [
        "Built during my AI/ML research internship at R&D (ENTC), COEP Technological University: the analysis pipeline, the fabric-type classifier, the Streamlit app, the PDF/CSV reports and the test suite.",
        todo("Confirm: did you build it alone? Name your mentor/guide if you'd like them credited"),
      ],
      architecture: {
        caption: "One photo goes through five analysis stages; results feed the scoring rules, the on-screen report and the downloadable PDF/CSV.",
        tiers: [
          { label: "Input", nodes: [{ title: "Streamlit app", detail: "Upload or Google Drive link · DPI · ROI trim · batch roll mode" }] },
          {
            label: "Analysis",
            nodes: [
              { title: "Colour", detail: "MiniBatch K-Means · CIEDE2000 ΔE" },
              { title: "Pattern", detail: "2-D FFT + line filters" },
              { title: "Fabric type", detail: "OpenCLIP ViT-B/32 → logistic regression" },
              { title: "Yarn density", detail: "Row/column frequency → EPI/PPI" },
              { title: "Defects", detail: "64×64 cell grid · robust z-scores · FFT weave removal" },
            ],
          },
          { label: "Scoring", nodes: [{ title: "ASTM D5430 points", detail: "Grades & pass rules from config.yaml" }] },
          { label: "Output", nodes: [{ title: "Report", detail: "Plotly views · PDF (ReportLab) · CSV defect list" }] },
        ],
      },
      techChoices: [
        { tech: "OpenCV, scikit-image, SciPy", use: "Image processing: FFT-based pattern and weave analysis, texture features, region detection for defects." },
        { tech: "OpenCLIP + scikit-learn", use: "Fabric-type recognition: ViT-B/32 image embeddings with a logistic-regression classifier on top (optional; falls back to a rule-based match without it)." },
        { tech: "Streamlit + Plotly", use: "The inspection interface and interactive result charts." },
        { tech: "ReportLab", use: "Generates the downloadable PDF inspection report." },
        { tech: "YAML config", use: "Score penalties, grade cut-offs and pass rules are editable; invalid values stop the app instead of producing wrong grades." },
        { tech: "pytest", use: "Tests for the analyzer, image loading, quality scoring, fabric naming and the report." },
      ],
      challenges: [
        {
          title: "Similar-looking fabrics",
          body: "Cotton, viscose and polyester are hard to tell apart from a photo. Instead of always forcing a guess, the app reports \"Uncertain: A or B\" when the model's confidence is below a threshold validated on the test set.",
        },
        {
          title: "Finding small defects in a pattern",
          body: "A weave is a strong repeating texture, which hides small defects. The defect stage removes the weave using its 2-D FFT peaks; what's left highlights snags and broken yarns.",
        },
        {
          title: "Measurements depend on the photo",
          body: "Defect sizes and yarn density depend on the photo's real DPI, so the app asks for it and says so. A per-photo score is labelled as indicative, not an ASTM acceptance decision, which is judged on full rolls by a qualified inspector.",
        },
        {
          title: "Running the model on a free server",
          body: "The image model needs roughly 0.6–1 GB of memory. The ML packages are optional, CPU-only PyTorch keeps the install small, and an environment variable switches the model off if the server runs out of memory.",
        },
      ],
      outcome: [
        "Fabric-type accuracy, measured once on the 393-photo test split of TextileClass-7 (never used for training or tuning): 65.1% for the top guess across 7 types, 81.9% with the true type in the top 2, and 82.8% on the roughly half of photos where the model is confident (≥ 55%). The rule-based fallback scores 14.2%, the same as random guessing.",
        "Produces a PDF report and CSV defect list per sample, and a roll-level pass/fail in batch mode.",
        todo("Add any outcome from the internship: was it demoed to the lab or used on real samples?"),
      ],
      screenshots: [],
    },
  },

  /* ───────────────────────── Grromio ───────────────────────── */
  {
    slug: "grromio",
    title: "Grromio",
    tagline:
      "Book a barber near you from the web or the mobile app. Salons manage bookings, payments, stock and customers in one place.",
    status: "Completed",
    context: todo("Context: personal project, team project, or client work? Your role?"),
    stack: ["React", "React Native (Expo)", "Django REST Framework", "PostgreSQL", "scikit-learn", "Razorpay"],
    categories: ["Web", "Mobile"],
    code: "https://github.com/Kshitij0303/Grromio-main",
    live: todo("Add a live link if it's deployed"),
    caseStudy: {
      problem: [
        "Booking a barber usually means calling around. Salons, in turn, run on guesswork for staffing and stock.",
        "Grromio lets customers find nearby barbers, bundle services into one appointment (including at-home visits) and pay online, and gives salons revenue analytics, inventory, a customer CRM and a demand forecast.",
      ],
      role: [todo("Describe your role: did you build it alone or with a team? Which parts were yours?")],
      architecture: {
        caption: "Web and mobile clients share one Django REST API, which hosts the booking engine, the AI features and the business tools.",
        tiers: [
          {
            label: "Clients",
            nodes: [
              { title: "React web app", detail: "Vite · Tailwind · Framer Motion · Leaflet maps" },
              { title: "Mobile app", detail: "React Native · Expo" },
            ],
          },
          { label: "API", nodes: [{ title: "Django REST Framework", detail: "SimpleJWT auth · customer & barber roles" }] },
          {
            label: "Services",
            nodes: [
              { title: "Booking engine", detail: "Slots · group & at-home bookings · Razorpay · coupons" },
              { title: "AI engine", detail: "Face-shape analysis · service matching · demand forecasting" },
              { title: "Business layer", detail: "Analytics · inventory · CRM" },
            ],
          },
          {
            label: "Data",
            nodes: [
              { title: "PostgreSQL", detail: "SQLite in development" },
              { title: "Media storage", detail: "Local in dev · S3-compatible in prod" },
            ],
          },
        ],
      },
      techChoices: [
        { tech: "Django + DRF", use: "REST API for both clients, with JWT auth (SimpleJWT) and role-based permissions." },
        { tech: "PostgreSQL / SQLite", use: "SQLite in development, PostgreSQL-compatible configuration for production." },
        { tech: "scikit-learn", use: "GradientBoostingRegressor demand forecast, compared per salon against a historical baseline." },
        { tech: "React 19 + Leaflet", use: "Web app with map-based barber discovery." },
        { tech: "React Native (Expo)", use: "Mobile app with location and image picking." },
        { tech: "Razorpay", use: "Online payment with signature verification, plus a mock mode for local testing." },
      ],
      challenges: [
        {
          title: "Preventing double bookings",
          body: "Two customers can try to book the same barber and slot at the same moment. Booking runs inside a database transaction with row-level locking (select_for_update), so concurrent attempts are serialised.",
        },
        {
          title: "Avoiding data leakage in the forecast",
          body: "All 12 lag and rolling features are shifted by one step so the model never sees the value it's predicting, and validation uses a chronological split (first 80% of dates to train, last 20% to validate).",
        },
        {
          title: "Comparing with a simple baseline",
          body: "For each salon the system measures validation MAE for both the gradient-boosting model and a naïve day-hour baseline, and serves whichever is more accurate. It reports MAE, RMSE and R² without dressing R² up as a confidence score.",
        },
        {
          title: "Booking several services at once",
          body: "Bundled services and group bookings (1–5 people) block one continuous slot: the combined duration of all services times the number of guests. At-home visits are limited to a 3 km radius with a distance-based travel fee.",
        },
      ],
      outcome: [
        "Forecasting is currently evaluated on synthetic appointment history; performance on real customer traffic has not been measured yet.",
        "Includes security tests for privilege escalation and audit logging.",
        todo("Add a real outcome if any: deployed, used by a salon, demoed?"),
      ],
      screenshots: [],
    },
  },

  /* ───────────────────────── Other projects ───────────────────────── */
  {
    slug: "scholar-ai",
    title: "ScholarAI",
    tagline:
      "A study app: open a PDF, highlight any passage, and get an explanation, a summary, a translation, flashcards or a quiz.",
    status: "Completed",
    stack: ["Flutter", "Dart", "Riverpod", "FastAPI", "SQLAlchemy", "Ollama (Qwen 2.5)"],
    categories: ["Mobile", "AI/ML"],
    code: "https://github.com/Kshitij0303/scholar_ai-master",
  },
  {
    slug: "posterleague",
    title: "PosterLeague",
    tagline:
      "A Shopify store for a poster brand: a custom theme with an Ajax cart drawer, wishlist and dark mode, plus a Python pipeline that watermarks artwork before upload.",
    status: "In progress",
    context: "Freelance project",
    stack: ["Shopify Liquid", "JavaScript", "CSS", "Python", "Pillow"],
    categories: ["Web"],
    code: "https://github.com/Kshitij0303/posterleague",
    live: todo("Add the store URL"),
  },
];

export const featuredProjects = projects.filter((p) => p.caseStudy);
export const otherProjects = projects.filter((p) => !p.caseStudy);

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
