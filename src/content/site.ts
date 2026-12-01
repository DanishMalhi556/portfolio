import type { Site } from "./types";

// All copy on the site lives here.
//
// Placeholders:
//   TODO_*      links/assets not provided yet. Components hide or disable anything still set to a
//               TODO_* value (socials hidden, email box hidden, CV button disabled).
//   TODO(Dani)  copy that needs your real wording or details.

export const site: Site = {
  name: "Danish Malhi", // TODO(Dani): confirm display name
  firstName: "Dani",
  shortName: "DM",
  role: "Software Engineer — Applied AI & Product",
  headline: "SE Student · Applied AI",
  location: "Karachi, PK",
  city: "Karachi",
  timezone: "Asia/Karachi",
  status: {
    available: true,
    label: "Open for new roles",
    detail: "Open to internships & junior roles",
  },
  email: "TODO_EMAIL",
  // Put the PDF in /public, then set href to "/Danish-Malhi-CV.pdf".
  cv: { href: "TODO_CV_PDF", label: "Download CV", short: "Resume", comingSoon: "CV coming soon" },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/DanishMalhi556",
      handle: "@DanishMalhi556",
      icon: "github",
    },
    { label: "LinkedIn", href: "TODO_LINKEDIN_URL", icon: "linkedin" },
    { label: "X", href: "TODO_X_URL", icon: "x" },
    { label: "Instagram", href: "TODO_INSTAGRAM_URL", icon: "instagram" },
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  ui: {
    skipToContent: "Skip to content",
    menu: "Menu",
    close: "Close",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primaryNav: "Primary",
    socials: "Social links",
    themeToggle: "Toggle colour theme",
    copy: "Copy",
    copied: "Copied ✓",
    copyEmail: "Copy email address",
    email: "Email",
    view: "View",
    scroll: "Scroll",
    backToTop: "Back to top ↑",
    localTime: "Local time",
  },

  header: { name: "Name", status: "Status", siteMap: "Site map", connect: "Let's connect" },

  preloader: { name: "Danish Malhi", skip: "Click to skip" },

  sections: {
    about: { id: "about", index: "01", label: "About" },
    featured: { id: "featured", index: "", label: "Featured project" },
    work: { id: "work", index: "02", label: "Selected work" },
    experience: { id: "experience", index: "03", label: "Experience" },
    toolkit: { id: "toolkit", index: "04", label: "Toolkit" },
    contact: { id: "contact", index: "05", label: "Contact" },
  },

  hero: {
    marquee: [
      ["AI Engineer", "Product Builder", "Software Engineer"],
      ["Machine Learning", "AR Experiences", "Growth Minded"],
    ],
    pitch:
      "I build AI-powered products end-to-end — from model to interface to launch. Final-year Software Engineer from Karachi.",
    // Drop a cut-out portrait at public/images/portrait.webp and it's used automatically (size read
    // from the file; until then the hero shows the "DM" monogram). See README → Portrait.
    portrait: { src: "/images/portrait.webp", alt: "Portrait of Danish Malhi" },
    primaryCta: { label: "View my work", href: "#work" },
  },

  about: {
    statement:
      "I'm a software engineer who sits between AI, engineering and product. I train models, ship apps, and I've run marketing for a startup — so I build things people actually use.",
    highlights: ["AI", "engineering", "product"],
    stats: [
      { value: 4, suffix: "+", label: "Years of SE study" },
      { value: 6, suffix: "+", label: "Projects shipped" },
      { value: 1, label: "Startup" },
      // TODO(Dani): one more stat
    ],
    more: { label: "More about me →", href: "#experience" },
  },

  featured: {
    slug: "spacear",
    eyebrow: "Final year project",
    problem: { label: "Problem", text: "Buying furniture without knowing if it fits." }, // TODO(Dani): refine
    solution: {
      label: "What it does",
      text: "AR room scanning, object detection and true-to-scale virtual placement.",
    },
    stackLabel: "Built with",
    cta: "Read case study →",
    // Scroll-scrubbed image sequence (§5.4). The current frames are generated placeholders
    // (npm run sequence:placeholder). TODO(Dani): replace with real frames — see SRS §14 for the
    // ffmpeg command — then update frames/width/height to match.
    sequence: {
      dir: "/sequences/spacear",
      frames: 120,
      ext: "webp",
      digits: 4,
      width: 1280,
      height: 720,
      focusX: 0.55, // focal point kept in view when cropped (0 = left, 1 = right)
      alt: "SpaceAR scanning a room, detecting a table and placing a true-to-scale sofa",
    },
    steps: "Step",
  },

  work: {
    filters: ["All", "AI-ML", "Mobile", "Web", "Product"],
    filterLabel: "Filter projects",
    count: { one: "project", other: "projects" },
    empty: "Nothing here yet.",
  },

  caseStudy: {
    role: "Role",
    year: "Year",
    stack: "Stack",
    links: "Links",
    live: "Live site",
    github: "GitHub",
    problem: "Problem",
    myRole: "My role",
    process: "Process",
    decisions: "Tech decisions",
    results: "Results & what I learned",
    gallery: "Gallery",
    next: "Next project",
    back: "All work",
    none: "—",
  },

  // TODO(Dani): replace drafts with real details, links and screenshots (3–5 per project).
  projects: [
    {
      slug: "spacear",
      title: "SpaceAR",
      category: "AR + Computer Vision",
      tags: ["Mobile", "AI-ML"],
      year: "2026", // TODO(Dani)
      featured: true,
      cover: { src: "/images/work/spacear/cover.webp", alt: "SpaceAR placing a sofa in a living room" },
      preview: { src: "/images/work/spacear/preview.webp", alt: "SpaceAR app preview" },
      summary:
        "An AR furniture app that scans your room, understands what's in it and lets you place true-to-scale 3D furniture before you buy.",
      problem:
        "People buy furniture from photos and measurements, then find out at home that it doesn't fit the space or the style.", // TODO(Dani)
      role: "Lead engineer — mobile app, AR pipeline and backend.", // TODO(Dani)
      process: [
        { title: "Research", body: "TODO(Dani): user interviews, competitor apps, scoping the FYP." },
        { title: "AR placement", body: "ARCore on Android and ARKit on iOS behind one Flutter interface." },
        {
          title: "Vision",
          body: "TODO(Dani): object detection model, training data and on-device inference.",
        },
        { title: "Catalogue", body: "A 100-item catalogue of optimised GLB models served from a free CDN." },
      ],
      decisions: [
        { title: "Flutter", body: "TODO(Dani): one codebase for Android and iOS." },
        { title: "FastAPI + Firebase", body: "TODO(Dani): why this backend split." },
      ],
      stack: ["Flutter", "ARCore", "TensorFlow", "OpenCV", "FastAPI", "Firebase"],
      results: ["TODO(Dani): outcome, metric or grade", "TODO(Dani): what you learned"],
      gallery: [],
      links: { github: undefined, live: undefined },
    },
    {
      slug: "customer-segmentation-fraud-detection",
      title: "Customer Segmentation & Fraud Detection",
      category: "Machine Learning",
      tags: ["AI-ML"],
      year: "2025", // TODO(Dani)
      featured: false,
      cover: {
        src: "/images/work/customer-segmentation-fraud-detection/cover.webp",
        alt: "Customer clusters plotted by spending behaviour",
      },
      preview: {
        src: "/images/work/customer-segmentation-fraud-detection/preview.webp",
        alt: "Clustering chart preview",
      },
      summary:
        "K-Means segmentation and KNN fraud detection, with a study of how the distance metric changes the results.",
      problem: "TODO(Dani): dataset and business question.",
      role: "TODO(Dani)",
      process: [
        { title: "Data prep", body: "TODO(Dani)" },
        { title: "Modelling", body: "K-Means for segments, KNN for fraud classification." },
        { title: "Metric study", body: "Compared Euclidean, Manhattan and other distance metrics." }, // TODO(Dani): confirm metrics
      ],
      decisions: [],
      stack: ["Python", "scikit-learn", "Pandas", "NumPy"],
      results: ["TODO(Dani)"],
      gallery: [],
      links: {},
    },
    {
      slug: "ai-search-agents",
      title: "AI Search Agents",
      category: "AI · Algorithms",
      tags: ["AI-ML"],
      year: "2025", // TODO(Dani)
      featured: false,
      cover: { src: "/images/work/ai-search-agents/cover.webp", alt: "A* search exploring a city graph" },
      preview: { src: "/images/work/ai-search-agents/preview.webp", alt: "Search visualiser preview" },
      summary: "A visualiser for A*, BFS and DFS solving the 8-puzzle and route-finding on a city graph.",
      problem: "TODO(Dani)",
      role: "TODO(Dani)",
      process: [],
      decisions: [],
      stack: ["Python"], // TODO(Dani)
      results: ["TODO(Dani)"],
      gallery: [],
      links: {},
    },
    {
      slug: "recruitment-portal",
      title: "Recruitment Portal",
      category: "Web Application",
      tags: ["Web"],
      year: "2025", // TODO(Dani)
      featured: false,
      cover: { src: "/images/work/recruitment-portal/cover.webp", alt: "Recruitment portal job listings" },
      preview: { src: "/images/work/recruitment-portal/preview.webp", alt: "Recruitment portal preview" },
      summary: "A job board and applicant tracker built with ASP.NET Core MVC.",
      problem: "TODO(Dani)",
      role: "TODO(Dani)",
      process: [],
      decisions: [],
      stack: ["ASP.NET Core MVC", "C#", "SQL"],
      results: ["TODO(Dani)"],
      gallery: [],
      links: {},
    },
    {
      slug: "palyt-growth-strategy",
      title: "Palyt.ai Growth Strategy",
      category: "Product · Marketing",
      tags: ["Product"],
      year: "2025", // TODO(Dani)
      featured: false,
      cover: { src: "/images/work/palyt-growth-strategy/cover.webp", alt: "Palyt.ai content calendar" },
      preview: { src: "/images/work/palyt-growth-strategy/preview.webp", alt: "Growth strategy preview" },
      summary:
        "Social strategy for a US 21+ enthusiast community platform: content calendar, ad budget tiers and video guides.",
      problem: "TODO(Dani)",
      role: "Marketing & strategy",
      process: [],
      decisions: [],
      stack: ["Trend research", "Content calendar", "Paid social", "CapCut"],
      results: ["TODO(Dani)"],
      gallery: [],
      links: {},
    },
    {
      slug: "portfolio",
      title: "This Portfolio",
      category: "Web · Motion",
      tags: ["Web"],
      year: "2026",
      featured: false,
      cover: { src: "/images/work/portfolio/cover.webp", alt: "This portfolio's hero section" },
      preview: { src: "/images/work/portfolio/preview.webp", alt: "Portfolio preview" },
      summary: "An editorial, motion-led portfolio built with Next.js, GSAP and Lenis.",
      problem: "A portfolio that tells a recruiter who I am in five seconds and still feels hand-made.",
      role: "Design and development",
      process: [],
      decisions: [],
      stack: ["Next.js", "TypeScript", "GSAP", "Lenis", "Tailwind CSS"],
      results: ["TODO(Dani)"],
      gallery: [],
      links: { github: "https://github.com/DanishMalhi556/portfolio" },
    },
  ],

  experience: [
    {
      role: "Marketing & Strategy",
      org: "Palyt.ai",
      kind: "work",
      start: "TODO(Dani)",
      end: "TODO(Dani)",
      location: "Remote",
      bullets: [
        "Built the social media strategy for a US 21+ enthusiast community platform.",
        "Planned the content calendar and tiered ad budgets.",
        "Produced video guides and ran ongoing trend research.",
      ],
      tags: ["Social strategy", "Content", "Paid ads", "CapCut"],
    },
    {
      role: "BS Software Engineering",
      org: "Iqra University",
      kind: "education",
      start: "TODO(Dani)",
      end: "TODO(Dani)",
      location: "Karachi, PK",
      bullets: [
        "AI/ML coursework: search, fuzzy logic, neural networks and machine learning.",
        "Web engineering with ASP.NET, plus formal methods.",
      ],
      tags: ["AI", "Machine Learning", "ASP.NET"],
    },
    // TODO(Dani): any internship / freelance work
  ],

  // `icon` is a simple-icons slug. TODO(Dani): trim/add.
  toolkit: {
    title: "Tools I build with",
    groups: [
      {
        group: "AI / ML",
        items: [
          { name: "Python", icon: "python" },
          { name: "TensorFlow", icon: "tensorflow" },
          { name: "scikit-learn", icon: "scikitlearn" },
          { name: "OpenCV", icon: "opencv" },
          { name: "NumPy", icon: "numpy" },
          { name: "Pandas", icon: "pandas" },
        ],
      },
      {
        group: "Mobile / AR",
        items: [{ name: "Flutter", icon: "flutter" }, { name: "Dart", icon: "dart" }, { name: "ARCore" }],
      },
      {
        group: "Backend",
        items: [
          { name: "FastAPI", icon: "fastapi" },
          { name: "Firebase", icon: "firebase" },
          { name: "ASP.NET Core", icon: "dotnet" },
          { name: "C#" },
          { name: "SQL" },
        ],
      },
      {
        group: "Web",
        items: [
          { name: "HTML", icon: "html5" },
          { name: "CSS", icon: "css" },
          { name: "JavaScript", icon: "javascript" },
          { name: "TypeScript", icon: "typescript" },
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextdotjs" },
          { name: "Tailwind CSS", icon: "tailwindcss" },
        ],
      },
      {
        group: "Tools",
        items: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "VS Code" },
          { name: "Figma", icon: "figma" },
          { name: "CapCut" },
        ],
      },
    ],
  },

  cta: {
    title: "Let's work together",
    button: "Get in touch",
    availability: "Currently open to internships & junior roles — replies within 24h.",
  },

  contact: {
    title: "Say hello",
    intro: "Hiring, building something, or just curious? Drop me a line.", // TODO(Dani)
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      subjects: ["Job opportunity", "Freelance project", "Collaboration", "Just saying hi"],
      submit: "Send message",
      sending: "Sending",
      success: "Thanks — I'll get back to you within 24h.",
      error: "Something went wrong. Please try again.",
      retry: "Retry",
      privacy: "I'll never share your data. Pinky promise.",
      subjectPlaceholder: "Choose one",
      honeypot: "Leave this field empty",
      errors: {
        name: "Please tell me your name.",
        email: "That email doesn't look right.",
        subject: "Pick a subject.",
        message: "A few more words, please (10+ characters).",
        rateLimited: "Too many messages — please try again in a few minutes.",
      },
    },
  },

  // Social links in the footer come from `socials` (TODO_* ones are hidden).
  footer: {
    credit: "Designed & built by Dani",
    notes: { label: "Notes", href: "/notes" },
  },

  notFound: {
    title: "404",
    marquee: ["404", "Page not found"],
    message: "This page doesn't exist — or it moved.",
    back: "Back home",
  },

  notes: {
    title: "Notes",
    comingSoon: "Coming soon",
    description: "Writing on AI, product and building things.",
  },

  seo: {
    title: "Danish Malhi — Software Engineer, Applied AI & Product",
    description:
      "Final-year Software Engineer from Karachi building AI-powered products end-to-end. Open to internships and junior roles.",
    // Custom domain later: set NEXT_PUBLIC_SITE_URL. On Vercel the production domain is used automatically.
    url:
      process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
    ogImage: "/opengraph-image",
    keywords: [
      "Danish Malhi",
      "Software Engineer",
      "Applied AI",
      "Machine Learning",
      "Flutter",
      "AR",
      "Karachi",
    ],
  },
};
