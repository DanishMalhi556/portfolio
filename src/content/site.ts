import type { Site } from "./types";

// All copy on the site lives here.
//
// Placeholders:
//   TODO_*      links/assets not provided yet. Components hide or disable anything still set to a
//               TODO_* value (socials hidden, email box hidden, CV button disabled).
//   TODO(Dani)  copy that needs your real wording or details.

export const site: Site = {
  name: "Danish Malhi",
  firstName: "Danish",
  shortName: "DM",
  role: "Software Engineer — Applied AI",
  headline: "SE Student · Applied AI",
  location: "Karachi, PK",
  city: "Karachi",
  timezone: "Asia/Karachi",
  status: {
    available: true,
    label: "Open for new roles",
    detail: "Open to internships & junior roles",
  },
  email: "dkmalhi2004@gmail.com",
  // Put the PDF in /public with this exact name.
  cv: { href: "/Danish-Malhi-CV.pdf", label: "Download CV", short: "Resume", comingSoon: "CV coming soon" },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/DanishMalhi556",
      handle: "@DanishMalhi556",
      icon: "github",
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/danish-malhi-9b25651aa/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/danish_malhi556/", icon: "instagram" },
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
      ["AI Engineer", "Mobile & AR", "Software Engineer"],
      ["Machine Learning", "Computer Vision", "Design Eye"],
    ],
    pitch:
      "I build AI-powered apps end-to-end — from model to interface. Final-year Software Engineering student from Karachi, open to internships.",
    // Cut-out portrait at public/images/portrait.webp (until then the hero shows the "DM" monogram).
    portrait: { src: "/images/portrait.webp", alt: "Portrait of Danish Malhi" },
    primaryCta: { label: "View my work", href: "#work" },
  },

  about: {
    statement:
      "I'm a software engineer working where AI meets real apps. I train models, build mobile and web apps, and lead my final-year AR team — so I care about the whole thing working, end to end.",
    highlights: ["AI", "real apps", "end to end"],
    stats: [
      { value: 3, suffix: "+", label: "Years of SE study" },
      { value: 6, label: "Projects built" },
      { value: 4, label: "People on my FYP team" },
      { value: 6, suffix: "+", label: "Years designing for print" },
    ],
    more: { label: "More about me →", href: "#experience" },
  },

  featured: {
    slug: "spacear",
    eyebrow: "Final year project",
    problem: {
      label: "Problem",
      text: "Furnishing a room is guesswork — will this sofa fit, and does it match the style?",
    },
    solution: {
      label: "What it does",
      text: "Detects your room's furniture and style with AI, recommends matching pieces, and lets you place them in AR at true scale.",
    },
    stackLabel: "Built with",
    cta: "Read case study →",
    // Scroll-scrubbed image sequence. Current frames are generated placeholders
    // (npm run sequence:placeholder). Replace with real frames, then update frames/width/height.
    sequence: {
      dir: "/sequences/spacear",
      frames: 120,
      ext: "webp",
      digits: 4,
      width: 1280,
      height: 720,
      focusX: 0.55,
      alt: "SpaceAR detecting furniture in a room and placing a true-to-scale 3D sofa",
    },
    steps: "Step",
  },

  work: {
    filters: ["All", "AI-ML", "Mobile", "Web", "Systems"],
    filterLabel: "Filter projects",
    count: { one: "project", other: "projects" },
    empty: "Nothing here yet.",
  },

  caseStudy: {
    label: "Case study",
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

  projects: [
    {
      slug: "spacear",
      title: "SpaceAR",
      category: "AR + Computer Vision",
      tags: ["Mobile", "AI-ML"],
      year: "2026",
      featured: true,
      cover: { src: "/images/work/spacear/cover.webp", alt: "SpaceAR placing a 3D sofa in a real room" },
      preview: { src: "/images/work/spacear/preview.webp", alt: "SpaceAR app preview" },
      summary:
        "An AR + AI interior design app: point your camera at a room, get furniture recommendations based on its detected style, then place 3D models in your real space.",
      problem:
        "People furnishing or redesigning a room buy from photos and guesswork, then find out at home that a piece doesn't fit the space or the style.",
      role: "Team lead & primary developer in a team of 4 — architecture, Flutter app, AR integration, FastAPI backend, YOLOX detection pipeline and admin panel.",
      process: [
        {
          title: "Research & design",
          body: "The team ran UI/UX research and wireframed the screens; I turned them into a 12-screen interactive prototype and a shared design system.",
        },
        {
          title: "Detection pipeline",
          body: "A room photo goes to the FastAPI backend: OpenCV resizes and normalises it, YOLOX-Nano detects existing furniture and classifies the room's style, and the API returns recommendations with confidence scores.",
        },
        {
          title: "AR placement",
          body: "One Flutter codebase using ar_flutter_plugin_plus — ARKit on iOS, ARCore on Android — to place true-to-scale 3D furniture on detected surfaces.",
        },
        {
          title: "Accounts & data",
          body: "Firebase Auth for sign-in, Firestore for saved room analyses, designs and profiles.",
        },
        {
          title: "FYP-II (in progress)",
          body: "AR view with catalogue tabs and pre-selected recommendations, admin panel with analytics, AR screenshot saving, rejecting non-room photos, catalogue caching and UI polish.",
        },
      ],
      decisions: [
        {
          title: "Flutter + ar_flutter_plugin_plus",
          body: "One codebase for iOS and Android, including AR, instead of two native apps.",
        },
        {
          title: "Inference on FastAPI",
          body: "Running YOLOX on the server keeps the app light and lets the model improve without shipping an app update.",
        },
        {
          title: "Firebase for everything else",
          body: "Auth and storage without running my own servers, so effort goes into the AR and ML parts.",
        },
        {
          title: "Heavy work off the main isolate",
          body: "Image processing and network calls run off Flutter's main isolate so the UI never freezes.",
        },
      ],
      stack: [
        "Flutter",
        "Dart",
        "ARKit",
        "ARCore",
        "YOLOX-Nano",
        "TensorFlow",
        "OpenCV",
        "FastAPI",
        "Firebase",
      ],
      results: [
        "FYP-I graded A; FYP-II in progress.",
        "Hardest parts: making ARKit plane detection stable, and running a real-time ML pipeline in Flutter without freezing the UI — both solved by moving heavy work off the main isolate.",
      ],
      gallery: [],
      links: {},
    },
    {
      slug: "customer-segmentation-fraud-detection",
      title: "Customer Segmentation & Fraud Detection",
      category: "Machine Learning",
      tags: ["AI-ML"],
      year: "2026",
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
        "K-Means customer segmentation and KNN fraud detection on auto-insurance claims, with a study of how the distance metric changes the results.",
      problem:
        "Two questions on real datasets: which customer groups exist, and which auto-insurance claims look fraudulent — when fraud cases are rare.",
      role: "Solo — AI Lab coursework, Iqra University.",
      process: [
        {
          title: "Data prep",
          body: "Cleaned and scaled the features, and used undersampling to balance the rare fraud class.",
        },
        { title: "Segmentation", body: "K-Means to group customers by behaviour." },
        { title: "Fraud detection", body: "KNN to classify insurance claims as genuine or fraudulent." },
        {
          title: "Metric study",
          body: "Compared Euclidean, Manhattan and Minkowski distance for the KNN model.",
        },
      ],
      decisions: [],
      stack: ["Python", "scikit-learn", "Pandas", "NumPy"],
      results: [
        "Manhattan distance gave the best fraud-detection results, ahead of Euclidean and Minkowski.",
        "Learned how class imbalance can make a model look accurate while missing the cases that matter, and how undersampling helps.",
      ],
      gallery: [],
      links: {},
    },
    {
      slug: "recruitment-form",
      title: "Recruitment Form — 3 ASP.NET Frameworks",
      category: "Web · .NET",
      tags: ["Web"],
      year: "2026",
      featured: false,
      cover: { src: "/images/work/recruitment-form/cover.webp", alt: "Recruitment form with validation" },
      preview: { src: "/images/work/recruitment-form/preview.webp", alt: "Recruitment form preview" },
      summary:
        "The same recruitment form built three times — ASP.NET Web Forms, classic MVC and ASP.NET Core MVC — to compare how each framework handles models, validation and views.",
      problem:
        "Understanding how ASP.NET evolved by building one real feature across its three main frameworks.",
      role: "Solo — Web Engineering coursework.",
      process: [
        { title: "Web Forms", body: "Server controls, code-behind and built-in validators." },
        {
          title: "Classic MVC",
          body: "Model, controller and view, with validation through data annotations.",
        },
        {
          title: "ASP.NET Core MVC",
          body: "The modern, cross-platform version with tag helpers and dependency injection.",
        },
      ],
      decisions: [],
      stack: ["C#", "ASP.NET Web Forms", "ASP.NET MVC", "ASP.NET Core MVC", "Razor"],
      results: [
        "All three versions working with full form validation.",
        "Learned why Core MVC replaced the older frameworks: cleaner separation of concerns, easier testing, and it runs on any OS.",
      ],
      gallery: [],
      links: {},
    },
    {
      slug: "network-design",
      title: "Multi-VLAN Network Design",
      category: "Networking",
      tags: ["Systems"],
      year: "2025",
      featured: false,
      cover: {
        src: "/images/work/network-design/cover.webp",
        alt: "Network topology in Cisco Packet Tracer",
      },
      preview: { src: "/images/work/network-design/preview.webp", alt: "Network topology preview" },
      summary:
        "A segmented network built in Cisco Packet Tracer with subnetting, VLANs and inter-VLAN routing, tested at packet level.",
      problem:
        "Design a network that keeps departments on separate segments but still lets them communicate reliably.",
      role: "DCCN (Data Communication & Computer Networks) course project.",
      process: [
        { title: "Topology", body: "Configured routers, switches and end devices in Cisco Packet Tracer." },
        { title: "Addressing", body: "Planned IP addressing and subnetting for efficient segmentation." },
        { title: "VLANs", body: "Set up VLANs and inter-VLAN routing between the segments." },
        {
          title: "Testing",
          body: "Simulated traffic, analysed TCP/IP at packet level, and troubleshot connectivity issues.",
        },
      ],
      decisions: [],
      stack: ["Cisco Packet Tracer", "TCP/IP", "VLANs", "Subnetting"],
      results: ["A working multi-segment network with verified connectivity between all VLANs."],
      gallery: [],
      links: {},
    },
    {
      slug: "employee-payroll-system",
      title: "Employee Payroll System",
      category: "Database",
      tags: ["Systems"],
      year: "2025",
      featured: false,
      cover: { src: "/images/work/employee-payroll-system/cover.webp", alt: "Payroll database schema" },
      preview: { src: "/images/work/employee-payroll-system/preview.webp", alt: "Payroll database preview" },
      summary:
        "A normalised SQL Server database for employee payroll, with queries for salary calculation, record management and reporting.",
      problem: "Store employee and salary data without duplication, and calculate payroll reliably.",
      role: "Database course project.",
      process: [
        { title: "Design", body: "Designed the relational schema and normalised it to remove redundancy." },
        {
          title: "Relationships",
          body: "Linked tables with primary and foreign keys to keep data consistent.",
        },
        { title: "Queries", body: "Wrote SQL for salary calculation, record management and reports." },
      ],
      decisions: [],
      stack: ["SQL Server", "T-SQL"],
      results: ["A normalised payroll database with working salary and reporting queries."],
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
      summary: "An editorial, motion-led portfolio built with Next.js, GSAP and Lenis — and still fast.",
      problem: "A portfolio that tells a recruiter who I am in five seconds and still feels hand-made.",
      role: "Design direction, spec and development — built AI-assisted with Claude Code.",
      process: [
        {
          title: "Spec first",
          body: "Studied award-winning portfolios, then wrote a full requirements spec before any code.",
        },
        {
          title: "Phased build",
          body: "Six phases, each on its own branch with a reviewed pull request and a Vercel preview.",
        },
        {
          title: "Performance pass",
          body: "Deferred the animation library, skipped the preloader on phones and server-rendered the header.",
        },
      ],
      decisions: [
        {
          title: "Motion without the weight",
          body: "GSAP and Lenis load after first paint, so the hero appears instantly.",
        },
      ],
      stack: ["Next.js", "TypeScript", "GSAP", "Lenis", "Tailwind CSS", "Vercel"],
      results: ["Mobile PageSpeed: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO."],
      gallery: [],
      links: { github: "https://github.com/DanishMalhi556/portfolio" },
    },
  ],

  experience: [
    {
      role: "BS Software Engineering",
      org: "Iqra University",
      kind: "education",
      start: "2023",
      end: "2027",
      location: "Karachi, PK",
      bullets: [
        "Final-year project SpaceAR: team lead of 4, FYP-I graded A.",
        "AI/ML coursework: search algorithms, fuzzy logic, neural networks and machine learning.",
        "Web engineering (ASP.NET), computer networks, databases and formal methods.",
      ],
      tags: ["AI", "Machine Learning", "Mobile", "ASP.NET"],
    },
    {
      role: "Graphic Designer",
      org: "Family business",
      kind: "work",
      start: "2016",
      end: "Present",
      location: "Umerkot, PK",
      bullets: [
        "Designed banners and visiting cards for local customers — regularly from 2016 to 2022, and during vacations since.",
        "Prepared vector artwork for plotter cutting.",
      ],
      tags: ["CorelDRAW", "Photoshop", "Print design"],
    },
  ],

  // `icon` is a simple-icons slug.
  toolkit: {
    title: "Tools I build with",
    groups: [
      {
        group: "AI / ML",
        items: [
          { name: "Python", icon: "python" },
          { name: "TensorFlow", icon: "tensorflow" },
          { name: "YOLOX" },
          { name: "scikit-learn", icon: "scikitlearn" },
          { name: "OpenCV", icon: "opencv" },
          { name: "NumPy", icon: "numpy" },
          { name: "Pandas", icon: "pandas" },
        ],
      },
      {
        group: "Mobile / AR",
        items: [
          { name: "Flutter", icon: "flutter" },
          { name: "Dart", icon: "dart" },
          { name: "ARKit" },
          { name: "ARCore" },
        ],
      },
      {
        group: "Backend & Data",
        items: [
          { name: "FastAPI", icon: "fastapi" },
          { name: "Firebase", icon: "firebase" },
          { name: "ASP.NET Core", icon: "dotnet" },
          { name: "C#" },
          { name: "SQL Server" },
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
          { name: "Cisco Packet Tracer" },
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
    intro: "Hiring, building something, or just curious? Drop me a line.",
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

  footer: {
    credit: "Designed & built by Danish Malhi",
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
    description: "Writing on AI, AR and building things.",
  },

  seo: {
    title: "Danish Malhi — Software Engineer, Applied AI",
    description:
      "Final-year Software Engineering student from Karachi building AI-powered mobile and web apps. Team lead on SpaceAR, an AR + AI interior design app. Open to internships.",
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
      "Computer Vision",
      "Flutter",
      "AR",
      "Karachi",
    ],
  },
};
