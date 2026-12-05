export type ProjectTag = "AI-ML" | "Mobile" | "Web" | "Systems";
export type WorkFilter = "All" | ProjectTag;

export type ImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type SocialLink = LinkItem & {
  icon: "github" | "linkedin" | "x" | "instagram";
  handle?: string;
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export type Step = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  tags: ProjectTag[];
  year: string;
  featured: boolean;
  cover: ImageAsset;
  preview: ImageAsset;
  summary: string;
  problem: string;
  role: string;
  process: Step[];
  decisions: Step[];
  stack: string[];
  results: string[];
  gallery: ImageAsset[];
  links: { live?: string; github?: string };
};

export type Experience = {
  role: string;
  org: string;
  kind: "work" | "education" | "freelance";
  start: string;
  end: string;
  location: string;
  bullets: string[];
  tags: string[];
};

export type StackGroup = {
  group: string;
  items: { name: string; icon?: string }[];
};

export type SectionMeta = {
  id: string;
  index: string;
  label: string;
};

export type Site = {
  name: string;
  firstName: string;
  shortName: string;
  role: string;
  headline: string;
  location: string;
  city: string;
  timezone: string;
  status: { available: boolean; label: string; detail: string };
  email: string;
  cv: { href: string; label: string; short: string; comingSoon: string };
  socials: SocialLink[];
  nav: LinkItem[];
  ui: {
    skipToContent: string;
    menu: string;
    close: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    socials: string;
    themeToggle: string;
    copy: string;
    copied: string;
    copyEmail: string;
    email: string;
    view: string;
    scroll: string;
    backToTop: string;
    localTime: string;
  };
  header: { name: string; status: string; siteMap: string; connect: string };
  preloader: { name: string; skip: string };
  sections: Record<"about" | "featured" | "work" | "experience" | "toolkit" | "contact", SectionMeta>;
  hero: {
    marquee: [string[], string[]];
    pitch: string;
    portrait: ImageAsset;
    primaryCta: LinkItem;
  };
  about: {
    statement: string;
    highlights: string[];
    stats: Stat[];
    more: LinkItem;
  };
  featured: {
    slug: string;
    eyebrow: string;
    problem: { label: string; text: string };
    solution: { label: string; text: string };
    stackLabel: string;
    cta: string;
    sequence: {
      dir: string;
      frames: number;
      ext: "webp" | "jpg";
      digits: number;
      width: number;
      height: number;
      focusX: number;
      alt: string;
    };
    steps: string;
  };
  work: {
    filters: WorkFilter[];
    filterLabel: string;
    count: { one: string; other: string };
    empty: string;
  };
  caseStudy: {
    /** Used in titles and social cards: "<project> — Case study | <name>". */
    label: string;
    role: string;
    year: string;
    stack: string;
    links: string;
    live: string;
    github: string;
    problem: string;
    myRole: string;
    process: string;
    decisions: string;
    results: string;
    gallery: string;
    next: string;
    back: string;
    none: string;
  };
  projects: Project[];
  experience: Experience[];
  toolkit: { title: string; groups: StackGroup[] };
  cta: { title: string; button: string; availability: string };
  contact: {
    title: string;
    intro: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      subjects: string[];
      submit: string;
      sending: string;
      success: string;
      error: string;
      retry: string;
      privacy: string;
      subjectPlaceholder: string;
      honeypot: string;
      errors: { name: string; email: string; subject: string; message: string; rateLimited: string };
    };
  };
  footer: { credit: string; notes: LinkItem };
  notFound: { title: string; marquee: string[]; message: string; back: string };
  notes: { title: string; comingSoon: string; description: string };
  seo: { title: string; description: string; url: string; ogImage: string; keywords: string[] };
};
