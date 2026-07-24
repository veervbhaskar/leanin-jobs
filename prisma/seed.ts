import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// NOTE: companies and roles below are FICTIONAL. They're written to feel
// realistic so the product can be evaluated, but no real organization's data
// (including the women-in-leadership figures) is represented here.

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

type CompanySeed = {
  slug: string;
  name: string;
  logoEmoji: string;
  brandColor: string;
  industry: string;
  tagline: string;
  about: string;
  hqLocation: string;
  employeeCount: string;
  womenLeadershipPct: number;
  website: string;
};

const companies: CompanySeed[] = [
  {
    slug: "lumen-health",
    name: "Lumen Health",
    logoEmoji: "🩺",
    brandColor: "#0EA5A4",
    industry: "Healthcare",
    tagline: "Preventive care for everyone",
    about:
      "Lumen Health builds the software that helps clinics catch health issues earlier. We're a team of clinicians and engineers reimagining primary care for the next hundred million patients.",
    hqLocation: "Boston, MA",
    employeeCount: "1,000–5,000",
    womenLeadershipPct: 52,
    website: "https://lumenhealth.example",
  },
  {
    slug: "northwind-financial",
    name: "Northwind Financial",
    logoEmoji: "🧭",
    brandColor: "#6366F1",
    industry: "Fintech",
    tagline: "Money that works for real life",
    about:
      "Northwind is a modern financial platform for the 60% of people traditional banks overlook. We pair transparent products with tooling that makes good decisions easy.",
    hqLocation: "New York, NY",
    employeeCount: "5,000–10,000",
    womenLeadershipPct: 44,
    website: "https://northwind.example",
  },
  {
    slug: "verdant",
    name: "Verdant",
    logoEmoji: "🌱",
    brandColor: "#22C55E",
    industry: "Climate",
    tagline: "Software for a cooler planet",
    about:
      "Verdant gives enterprises the measurement layer to cut emissions for real — not on paper. Remote-first, science-led, and moving fast because the deadline is fixed.",
    hqLocation: "Remote-first (US)",
    employeeCount: "200–500",
    womenLeadershipPct: 48,
    website: "https://verdant.example",
  },
  {
    slug: "cadence",
    name: "Cadence",
    logoEmoji: "🎧",
    brandColor: "#8B5CF6",
    industry: "Consumer",
    tagline: "Sound that moves you",
    about:
      "Cadence is the audio company for creators. From our spatial-sound hardware to our editing app, we help millions of people make and share things they're proud of.",
    hqLocation: "Los Angeles, CA",
    employeeCount: "500–1,000",
    womenLeadershipPct: 41,
    website: "https://cadence.example",
  },
  {
    slug: "bright-loom",
    name: "Bright Loom",
    logoEmoji: "🧵",
    brandColor: "#F97316",
    industry: "Commerce",
    tagline: "Tools for independent brands",
    about:
      "Bright Loom is the operating system for independent makers and small brands. We handle the plumbing — payments, inventory, shipping — so founders can focus on their craft.",
    hqLocation: "Austin, TX",
    employeeCount: "200–500",
    womenLeadershipPct: 55,
    website: "https://brightloom.example",
  },
  {
    slug: "aperture-labs",
    name: "Aperture Labs",
    logoEmoji: "🔭",
    brandColor: "#3B82F6",
    industry: "Data & AI",
    tagline: "Data you can trust",
    about:
      "Aperture Labs builds the trust layer for AI. Our platform helps teams evaluate, monitor, and explain the models they ship — so what reaches users is safe and fair.",
    hqLocation: "San Francisco, CA",
    employeeCount: "500–1,000",
    womenLeadershipPct: 39,
    website: "https://aperturelabs.example",
  },
  {
    slug: "harbor",
    name: "Harbor",
    logoEmoji: "⚓",
    brandColor: "#0F766E",
    industry: "B2B SaaS",
    tagline: "Operations, simplified",
    about:
      "Harbor is the workflow platform used by operations teams at thousands of growing companies. We turn messy processes into software anyone on the team can run.",
    hqLocation: "Seattle, WA",
    employeeCount: "1,000–5,000",
    womenLeadershipPct: 46,
    website: "https://harbor.example",
  },
  {
    slug: "marigold",
    name: "Marigold",
    logoEmoji: "🌼",
    brandColor: "#F59E0B",
    industry: "Education",
    tagline: "Learning that sticks",
    about:
      "Marigold is a learning platform for the workforce. We help people build durable skills through practice, coaching, and community — and help employers see it working.",
    hqLocation: "Chicago, IL",
    employeeCount: "200–500",
    womenLeadershipPct: 58,
    website: "https://marigold.example",
  },
  {
    slug: "atlas-mobility",
    name: "Atlas Mobility",
    logoEmoji: "🛰️",
    brandColor: "#475569",
    industry: "Transportation",
    tagline: "Moving cities forward",
    about:
      "Atlas Mobility builds the routing and payments backbone for public transit. When a city's buses and trains just work, we're usually somewhere in the stack.",
    hqLocation: "Denver, CO",
    employeeCount: "1,000–5,000",
    womenLeadershipPct: 37,
    website: "https://atlasmobility.example",
  },
  {
    slug: "coriander",
    name: "Coriander",
    logoEmoji: "🌿",
    brandColor: "#65A30D",
    industry: "Food Tech",
    tagline: "Good food, less waste",
    about:
      "Coriander connects restaurants and grocers with surplus supply before it's thrown away. Small team, big mission: cut food waste while making great food affordable.",
    hqLocation: "Portland, OR",
    employeeCount: "50–200",
    womenLeadershipPct: 61,
    website: "https://coriander.example",
  },
  {
    slug: "meridian-media",
    name: "Meridian Media",
    logoEmoji: "📡",
    brandColor: "#E11D48",
    industry: "Media",
    tagline: "Stories worth your time",
    about:
      "Meridian is a modern media company producing journalism, documentaries, and audio for a global audience. We back reporters with best-in-class product and design.",
    hqLocation: "Brooklyn, NY",
    employeeCount: "200–500",
    womenLeadershipPct: 53,
    website: "https://meridianmedia.example",
  },
  {
    slug: "solstice",
    name: "Solstice",
    logoEmoji: "☀️",
    brandColor: "#EAB308",
    industry: "Energy",
    tagline: "Clean energy for all",
    about:
      "Solstice makes community solar simple, so anyone can power their home with clean energy — no rooftop required. Remote-first team spread across 20 states.",
    hqLocation: "Remote-first (US)",
    employeeCount: "500–1,000",
    womenLeadershipPct: 43,
    website: "https://solstice.example",
  },
];

type JobSeed = {
  slug: string;
  companySlug: string;
  title: string;
  function:
    | "PRODUCT"
    | "ENGINEERING"
    | "DESIGN"
    | "DATA"
    | "MARKETING"
    | "OPERATIONS"
    | "SALES"
    | "PEOPLE"
    | "FINANCE";
  level:
    | "ENTRY"
    | "MID"
    | "SENIOR"
    | "LEAD"
    | "DIRECTOR"
    | "VP"
    | "EXECUTIVE";
  arrangement: "REMOTE" | "HYBRID" | "ONSITE";
  locationCity: string;
  salaryMin: number;
  salaryMax: number;
  summary: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  tags: string[];
  featured?: boolean;
  postedDaysAgo: number;
};

const jobs: JobSeed[] = [
  {
    slug: "vp-product-lumen-health",
    companySlug: "lumen-health",
    title: "VP of Product",
    function: "PRODUCT",
    level: "VP",
    arrangement: "HYBRID",
    locationCity: "Boston, MA",
    salaryMin: 265000,
    salaryMax: 330000,
    summary:
      "Own product strategy for our clinician platform and build the team that gets us to the next 10M patients.",
    description:
      "We're looking for a VP of Product to lead the roadmap for the tools clinicians use every day. You'll set strategy, grow a team of PMs, and partner closely with our clinical and engineering leaders. This is a seat at the leadership table for someone who wants their work to change how care is delivered.",
    responsibilities: [
      "Set and communicate a multi-year product vision for the clinician platform",
      "Hire, coach, and grow a team of product managers",
      "Partner with clinical leadership to translate care outcomes into product bets",
      "Own the metrics that connect product work to patient impact",
    ],
    qualifications: [
      "10+ years in product, including 3+ leading product teams",
      "Track record shipping complex B2B or healthcare software",
      "Experience building and mentoring high-performing teams",
      "Comfort operating from strategy down to weekly execution",
    ],
    benefits: [
      "Equity + performance bonus",
      "Fully paid medical, dental, vision",
      "16 weeks paid parental leave",
      "Annual leadership coaching stipend",
    ],
    tags: ["Leadership", "Healthcare", "Platform", "Hybrid"],
    featured: true,
    postedDaysAgo: 2,
  },
  {
    slug: "senior-product-manager-harbor",
    companySlug: "harbor",
    title: "Senior Product Manager, Workflows",
    function: "PRODUCT",
    level: "SENIOR",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 160000,
    salaryMax: 195000,
    summary:
      "Lead the workflow builder used by thousands of ops teams to turn chaos into software.",
    description:
      "As a Senior PM on Workflows, you'll own the no-code builder at the heart of Harbor. You'll talk to operators daily, ship weekly, and shape a product that lets non-engineers automate real work.",
    responsibilities: [
      "Own the roadmap for the workflow builder end to end",
      "Run continuous discovery with operators across industries",
      "Write crisp specs and partner tightly with design and eng",
      "Define success metrics and instrument every launch",
    ],
    qualifications: [
      "5+ years in product management for SaaS tools",
      "Experience with no-code, automation, or developer products",
      "Strong written communication and prioritization skills",
    ],
    benefits: [
      "Remote-first with home office budget",
      "Equity + 401(k) match",
      "Unlimited PTO with a 3-week minimum",
    ],
    tags: ["Remote", "SaaS", "No-code", "0→1"],
    featured: true,
    postedDaysAgo: 4,
  },
  {
    slug: "associate-product-manager-marigold",
    companySlug: "marigold",
    title: "Associate Product Manager",
    function: "PRODUCT",
    level: "ENTRY",
    arrangement: "HYBRID",
    locationCity: "Chicago, IL",
    salaryMin: 85000,
    salaryMax: 105000,
    summary:
      "Start your PM career on a team that will invest in you — mentorship built into the role.",
    description:
      "Our APM program pairs you with a senior PM mentor and gives you real ownership from day one. You'll help shape learning experiences used by hundreds of thousands of people building new skills.",
    responsibilities: [
      "Own small features from idea to launch with mentor support",
      "Analyze usage data to find opportunities",
      "Synthesize user interviews into clear insights",
    ],
    qualifications: [
      "0–2 years of experience; internships count",
      "Curiosity, structured thinking, and strong communication",
      "Passion for education and workforce mobility",
    ],
    benefits: [
      "Formal mentorship + APM cohort",
      "Learning stipend",
      "Hybrid schedule (2 days in office)",
    ],
    tags: ["Early career", "Mentorship", "EdTech"],
    postedDaysAgo: 6,
  },
  {
    slug: "staff-software-engineer-aperture-labs",
    companySlug: "aperture-labs",
    title: "Staff Software Engineer, Platform",
    function: "ENGINEERING",
    level: "LEAD",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 210000,
    salaryMax: 260000,
    summary:
      "Architect the systems that evaluate AI models at scale, and set the technical bar for the team.",
    description:
      "You'll lead the design of our model-evaluation platform — high-throughput, correctness-critical systems that teams rely on before shipping AI to production. Deep technical work with real influence over direction.",
    responsibilities: [
      "Own architecture for evaluation and monitoring pipelines",
      "Raise engineering quality through review, mentoring, and standards",
      "Partner with research to productionize new evaluation methods",
    ],
    qualifications: [
      "8+ years building distributed systems",
      "Strong in a systems language (Go, Rust, or similar) and Python",
      "Experience with data-intensive or ML infrastructure",
    ],
    benefits: [
      "Top-of-market equity",
      "Remote-first, async culture",
      "Conference + learning budget",
    ],
    tags: ["Remote", "AI", "Distributed systems", "Staff+"],
    featured: true,
    postedDaysAgo: 1,
  },
  {
    slug: "senior-frontend-engineer-cadence",
    companySlug: "cadence",
    title: "Senior Frontend Engineer",
    function: "ENGINEERING",
    level: "SENIOR",
    arrangement: "ONSITE",
    locationCity: "Los Angeles, CA",
    salaryMin: 165000,
    salaryMax: 205000,
    summary:
      "Craft the creator app used by millions to make and share audio — pixels and performance both matter.",
    description:
      "Join the app team building Cadence's audio editor. You care about interaction detail, animation, and shipping fast without breaking the experience. React, TypeScript, and the Web Audio API are your daily tools.",
    responsibilities: [
      "Build polished, performant UI for the creator app",
      "Own features end to end with design and product",
      "Push the craft bar for motion and interaction",
    ],
    qualifications: [
      "5+ years building production web apps with React + TypeScript",
      "An eye for detail and a portfolio that shows it",
      "Bonus: audio, canvas, or real-time experience",
    ],
    benefits: [
      "Onsite studio in LA with gear budget",
      "Equity + 401(k)",
      "Free concert tickets (really)",
    ],
    tags: ["Frontend", "React", "Consumer", "Onsite"],
    postedDaysAgo: 8,
  },
  {
    slug: "backend-engineer-northwind",
    companySlug: "northwind-financial",
    title: "Backend Engineer, Payments",
    function: "ENGINEERING",
    level: "MID",
    arrangement: "HYBRID",
    locationCity: "New York, NY",
    salaryMin: 130000,
    salaryMax: 165000,
    summary:
      "Build the payment systems that move money safely for millions of people.",
    description:
      "On the Payments team you'll design and ship services that are correct, observable, and fast. Money movement leaves no room for hand-waving — and that's exactly the kind of problem you enjoy.",
    responsibilities: [
      "Design and build payment services and APIs",
      "Own reliability, testing, and observability for your systems",
      "Collaborate on compliance-sensitive features",
    ],
    qualifications: [
      "3+ years backend engineering in production",
      "Solid with a typed backend stack and SQL databases",
      "Care for correctness, testing, and clear code",
    ],
    benefits: [
      "Hybrid (3 days in NYC office)",
      "Equity + generous 401(k) match",
      "Fully paid healthcare",
    ],
    tags: ["Backend", "Fintech", "Payments", "Hybrid"],
    postedDaysAgo: 5,
  },
  {
    slug: "engineering-manager-harbor",
    companySlug: "harbor",
    title: "Engineering Manager, Integrations",
    function: "ENGINEERING",
    level: "DIRECTOR",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 215000,
    salaryMax: 265000,
    summary:
      "Lead the team that connects Harbor to the tools every ops team already uses.",
    description:
      "You'll manage a team of engineers owning our integrations platform. You grow people, set direction, and stay close enough to the code to make sharp technical calls.",
    responsibilities: [
      "Manage, coach, and grow a team of 6–8 engineers",
      "Own delivery and technical direction for integrations",
      "Partner with product on roadmap and staffing",
    ],
    qualifications: [
      "2+ years managing engineers, 6+ years engineering total",
      "Track record growing engineers into their next level",
      "Strong technical judgment on APIs and platforms",
    ],
    benefits: [
      "Remote-first with quarterly team gatherings",
      "Management coaching program",
      "Equity + 401(k) match",
    ],
    tags: ["Management", "Remote", "Platform"],
    postedDaysAgo: 3,
  },
  {
    slug: "software-engineer-new-grad-atlas",
    companySlug: "atlas-mobility",
    title: "Software Engineer, New Grad",
    function: "ENGINEERING",
    level: "ENTRY",
    arrangement: "ONSITE",
    locationCity: "Denver, CO",
    salaryMin: 95000,
    salaryMax: 120000,
    summary:
      "Kick off your engineering career on systems that move whole cities.",
    description:
      "Our new-grad program gives you a mentor, a starter project, and a cohort. You'll work on real routing and payments systems that transit riders depend on every day.",
    responsibilities: [
      "Ship features with support from a mentor",
      "Write tested, reviewed, production code",
      "Learn the stack through pairing and code review",
    ],
    qualifications: [
      "New grad or <1 year experience",
      "Foundations in data structures and one language",
      "Excitement for public infrastructure",
    ],
    benefits: [
      "Structured new-grad program + mentor",
      "Relocation support to Denver",
      "Transit pass (of course)",
    ],
    tags: ["New grad", "Mentorship", "Onsite"],
    postedDaysAgo: 10,
  },
  {
    slug: "head-of-design-bright-loom",
    companySlug: "bright-loom",
    title: "Head of Design",
    function: "DESIGN",
    level: "VP",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 240000,
    salaryMax: 300000,
    summary:
      "Define the design vision for the platform thousands of independent brands run on.",
    description:
      "As Head of Design you'll build and lead the design org — product, brand, and research — and set the craft bar for a product makers genuinely love. A rare chance to own design end to end at a mission-driven company.",
    responsibilities: [
      "Set design vision and build the design organization",
      "Hire and mentor product, brand, and research designers",
      "Partner with product and eng leadership on strategy",
    ],
    qualifications: [
      "10+ years in design, 4+ leading design teams",
      "Portfolio spanning product and brand craft",
      "Experience scaling a design org and its systems",
    ],
    benefits: [
      "Leadership equity package",
      "Remote-first with annual offsites",
      "16 weeks paid parental leave",
    ],
    tags: ["Leadership", "Design", "Remote", "Commerce"],
    featured: true,
    postedDaysAgo: 7,
  },
  {
    slug: "senior-product-designer-lumen",
    companySlug: "lumen-health",
    title: "Senior Product Designer",
    function: "DESIGN",
    level: "SENIOR",
    arrangement: "HYBRID",
    locationCity: "Boston, MA",
    salaryMin: 150000,
    salaryMax: 185000,
    summary:
      "Design clinical tools that are calm, clear, and trustworthy under pressure.",
    description:
      "You'll design experiences clinicians rely on during real patient care — where clarity saves time and reduces error. This is design with weight, for people who value both craft and outcomes.",
    responsibilities: [
      "Own end-to-end design for clinician-facing features",
      "Run research with clinicians and translate it into design",
      "Contribute to and extend our design system",
    ],
    qualifications: [
      "5+ years in product design with a strong portfolio",
      "Experience designing complex, data-dense interfaces",
      "Empathy for users working in high-stakes settings",
    ],
    benefits: [
      "Hybrid schedule in Boston",
      "Fully paid healthcare",
      "Annual craft + conference budget",
    ],
    tags: ["Design", "Healthcare", "Design systems", "Hybrid"],
    postedDaysAgo: 9,
  },
  {
    slug: "product-designer-coriander",
    companySlug: "coriander",
    title: "Product Designer",
    function: "DESIGN",
    level: "MID",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 115000,
    salaryMax: 145000,
    summary:
      "Wear many hats designing the marketplace that keeps good food from the landfill.",
    description:
      "As one of our first designers you'll shape the whole experience — from the restaurant app to the shopper marketplace. Small team, huge surface area, real environmental impact.",
    responsibilities: [
      "Design across web and mobile for both sides of the marketplace",
      "Prototype quickly and validate with users",
      "Help establish our first design system",
    ],
    qualifications: [
      "3+ years product design experience",
      "Comfort with ambiguity and a bias to ship",
      "Interest in sustainability and marketplaces",
    ],
    benefits: [
      "Remote-first, small team ownership",
      "Equity in an early-stage company",
      "Surplus-food perks",
    ],
    tags: ["Design", "Remote", "Climate", "0→1"],
    postedDaysAgo: 12,
  },
  {
    slug: "director-data-science-northwind",
    companySlug: "northwind-financial",
    title: "Director of Data Science",
    function: "DATA",
    level: "DIRECTOR",
    arrangement: "HYBRID",
    locationCity: "New York, NY",
    salaryMin: 230000,
    salaryMax: 290000,
    summary:
      "Lead the data science org building the models behind fair, transparent financial products.",
    description:
      "You'll lead a team of data scientists building models for credit, risk, and personalization — with fairness as a first-class goal. Set the strategy, grow the team, and keep us honest about impact.",
    responsibilities: [
      "Lead and grow a team of data scientists",
      "Set modeling strategy across credit, risk, and growth",
      "Champion fairness, explainability, and rigor",
    ],
    qualifications: [
      "8+ years in data science, 3+ leading teams",
      "Depth in ML plus judgment about real-world tradeoffs",
      "Experience in a regulated domain a plus",
    ],
    benefits: [
      "Hybrid in NYC",
      "Leadership equity + bonus",
      "Fully paid healthcare",
    ],
    tags: ["Leadership", "Data science", "Fintech"],
    postedDaysAgo: 6,
  },
  {
    slug: "data-analyst-solstice",
    companySlug: "solstice",
    title: "Data Analyst",
    function: "DATA",
    level: "MID",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 100000,
    salaryMax: 130000,
    summary:
      "Turn messy energy data into the insights that grow community solar.",
    description:
      "You'll be the analytics backbone for our growth and operations teams — building the dashboards and analyses that help more households switch to clean energy.",
    responsibilities: [
      "Build dashboards and self-serve analytics",
      "Partner with growth and ops on key questions",
      "Own data quality for your domain",
    ],
    qualifications: [
      "3+ years in analytics with strong SQL",
      "Experience with a BI tool and a scripting language",
      "Clear communicator who tells stories with data",
    ],
    benefits: [
      "Remote-first across 20 states",
      "Equity + 401(k)",
      "Clean-energy credit for your home",
    ],
    tags: ["Remote", "Analytics", "Climate", "SQL"],
    postedDaysAgo: 11,
  },
  {
    slug: "ml-engineer-aperture-labs",
    companySlug: "aperture-labs",
    title: "Machine Learning Engineer",
    function: "DATA",
    level: "SENIOR",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 175000,
    salaryMax: 220000,
    summary:
      "Build the evaluation methods that decide whether an AI model is ready for the real world.",
    description:
      "You'll design and implement evaluation techniques for LLMs and other models — turning research ideas into robust tooling teams trust before they ship.",
    responsibilities: [
      "Implement and productionize model-evaluation methods",
      "Build datasets and metrics for fairness and robustness",
      "Collaborate across research and platform engineering",
    ],
    qualifications: [
      "5+ years in ML engineering or applied research",
      "Strong Python and solid software engineering habits",
      "Familiarity with LLM evaluation is a plus",
    ],
    benefits: [
      "Remote-first, async culture",
      "Top-of-market equity",
      "Compute + learning budget",
    ],
    tags: ["Remote", "AI", "ML", "Evaluation"],
    postedDaysAgo: 2,
  },
  {
    slug: "vp-marketing-cadence",
    companySlug: "cadence",
    title: "VP of Marketing",
    function: "MARKETING",
    level: "VP",
    arrangement: "HYBRID",
    locationCity: "Los Angeles, CA",
    salaryMin: 250000,
    salaryMax: 320000,
    summary:
      "Own the brand and growth engine for a consumer product creators adore.",
    description:
      "You'll lead brand, growth, and lifecycle marketing — building a team and a story that turns Cadence into a household name for creators. A high-visibility leadership seat.",
    responsibilities: [
      "Own marketing strategy across brand and growth",
      "Build and lead a multidisciplinary marketing team",
      "Partner with product on positioning and launches",
    ],
    qualifications: [
      "10+ years in marketing, 4+ leading teams",
      "Consumer brand and growth experience",
      "Strong storyteller and people leader",
    ],
    benefits: [
      "Leadership equity + bonus",
      "Hybrid in LA",
      "16 weeks paid parental leave",
    ],
    tags: ["Leadership", "Marketing", "Consumer"],
    postedDaysAgo: 5,
  },
  {
    slug: "content-marketing-manager-marigold",
    companySlug: "marigold",
    title: "Content Marketing Manager",
    function: "MARKETING",
    level: "MID",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 95000,
    salaryMax: 125000,
    summary:
      "Tell stories that help people believe they can build a new skill — and a new career.",
    description:
      "You'll own content strategy and production — from learner stories to thought leadership — that grows Marigold and inspires people to invest in themselves.",
    responsibilities: [
      "Own the content calendar across channels",
      "Write and edit high-quality content",
      "Measure what resonates and double down",
    ],
    qualifications: [
      "4+ years in content marketing",
      "Excellent writer and editor",
      "Passion for education and career growth",
    ],
    benefits: [
      "Remote-first",
      "Learning stipend",
      "Flexible schedule",
    ],
    tags: ["Remote", "Marketing", "Content", "EdTech"],
    postedDaysAgo: 13,
  },
  {
    slug: "chief-operating-officer-verdant",
    companySlug: "verdant",
    title: "Chief Operating Officer",
    function: "OPERATIONS",
    level: "EXECUTIVE",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 330000,
    salaryMax: 430000,
    summary:
      "Be the operational force multiplier for a climate company racing a fixed deadline.",
    description:
      "As COO you'll turn strategy into execution across the company — scaling our operations, finance, and go-to-market as we grow. A true partner to the CEO with a mandate to build.",
    responsibilities: [
      "Own company-wide operating rhythm and execution",
      "Scale operations, finance, and GTM functions",
      "Build the leadership team alongside the CEO",
    ],
    qualifications: [
      "12+ years with senior operational leadership",
      "Experience scaling a company through growth stages",
      "Deep commitment to climate impact",
    ],
    benefits: [
      "Executive equity package",
      "Remote-first with leadership offsites",
      "Comprehensive benefits",
    ],
    tags: ["Executive", "Operations", "Climate", "Remote"],
    featured: true,
    postedDaysAgo: 4,
  },
  {
    slug: "operations-manager-coriander",
    companySlug: "coriander",
    title: "Operations Manager",
    function: "OPERATIONS",
    level: "MID",
    arrangement: "ONSITE",
    locationCity: "Portland, OR",
    salaryMin: 90000,
    salaryMax: 120000,
    summary:
      "Keep surplus food moving — the logistics engine behind less waste.",
    description:
      "You'll own the day-to-day operations connecting suppliers, drivers, and buyers. Roll-up-your-sleeves work with visible, measurable impact on food waste.",
    responsibilities: [
      "Own logistics and fulfillment operations",
      "Build processes that scale with the network",
      "Partner with product to automate the manual",
    ],
    qualifications: [
      "4+ years in operations, ideally marketplace or logistics",
      "Comfort with data and process design",
      "Bias to action and a fixer's mindset",
    ],
    benefits: [
      "Onsite in Portland",
      "Early-stage equity",
      "Rescued-food perks",
    ],
    tags: ["Operations", "Climate", "Onsite", "Logistics"],
    postedDaysAgo: 14,
  },
  {
    slug: "director-people-harbor",
    companySlug: "harbor",
    title: "Director of People",
    function: "PEOPLE",
    level: "DIRECTOR",
    arrangement: "HYBRID",
    locationCity: "Seattle, WA",
    salaryMin: 200000,
    salaryMax: 250000,
    summary:
      "Build the people programs that make Harbor a place where careers accelerate.",
    description:
      "You'll own talent, culture, and development for a fast-growing company — designing the programs (including sponsorship and advancement) that help people do the best work of their careers.",
    responsibilities: [
      "Own people strategy across talent and development",
      "Design advancement, sponsorship, and DEI programs",
      "Coach managers to lead well",
    ],
    qualifications: [
      "8+ years in People/HR, 3+ in leadership",
      "Experience scaling people programs",
      "Genuine commitment to equity and inclusion",
    ],
    benefits: [
      "Hybrid in Seattle",
      "Leadership equity + bonus",
      "Generous family benefits",
    ],
    tags: ["Leadership", "People", "DEI", "Hybrid"],
    featured: true,
    postedDaysAgo: 3,
  },
  {
    slug: "recruiter-technical-atlas",
    companySlug: "atlas-mobility",
    title: "Technical Recruiter",
    function: "PEOPLE",
    level: "MID",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 95000,
    salaryMax: 125000,
    summary:
      "Bring in the engineers who keep cities moving — and champion an equitable hiring process.",
    description:
      "You'll own technical recruiting end to end, partnering with engineering leaders and building a process that widens the pipeline and reduces bias.",
    responsibilities: [
      "Own full-cycle technical recruiting",
      "Partner with hiring managers on inclusive processes",
      "Build pipeline through creative sourcing",
    ],
    qualifications: [
      "4+ years in technical recruiting",
      "Track record hiring engineers",
      "Commitment to equitable hiring",
    ],
    benefits: [
      "Remote-first",
      "Equity + 401(k)",
      "Transit pass",
    ],
    tags: ["Remote", "Recruiting", "People"],
    postedDaysAgo: 15,
  },
  {
    slug: "account-executive-harbor",
    companySlug: "harbor",
    title: "Account Executive, Mid-Market",
    function: "SALES",
    level: "MID",
    arrangement: "HYBRID",
    locationCity: "Seattle, WA",
    salaryMin: 110000,
    salaryMax: 150000,
    summary:
      "Help operations teams discover a tool that gives them their time back. OTE $220k+.",
    description:
      "You'll own mid-market deals from first call to close, working with operators who feel the pain Harbor solves. Consultative selling, warm inbound, and a product that demos itself.",
    responsibilities: [
      "Own the full mid-market sales cycle",
      "Run discovery and tailored demos",
      "Partner with CS for smooth handoffs",
    ],
    qualifications: [
      "4+ years closing B2B SaaS deals",
      "Consultative, discovery-led selling style",
      "Track record of hitting quota",
    ],
    benefits: [
      "Base + uncapped commission (OTE $220k+)",
      "Hybrid in Seattle",
      "Equity + 401(k)",
    ],
    tags: ["Sales", "SaaS", "Hybrid"],
    postedDaysAgo: 7,
  },
  {
    slug: "head-of-sales-northwind",
    companySlug: "northwind-financial",
    title: "Head of Sales",
    function: "SALES",
    level: "VP",
    arrangement: "ONSITE",
    locationCity: "New York, NY",
    salaryMin: 240000,
    salaryMax: 310000,
    summary:
      "Build and lead the team bringing modern financial products to the businesses that need them.",
    description:
      "You'll build our sales org from a strong foundation — hiring, coaching, and setting the strategy to scale revenue responsibly. A leadership seat with real ownership.",
    responsibilities: [
      "Own sales strategy and revenue targets",
      "Hire, coach, and grow the sales team",
      "Partner with product on packaging and pricing",
    ],
    qualifications: [
      "10+ years in sales, 4+ leading teams",
      "Experience scaling a sales org",
      "Fintech or regulated-industry background a plus",
    ],
    benefits: [
      "Onsite in NYC",
      "Leadership equity + bonus",
      "Fully paid healthcare",
    ],
    tags: ["Leadership", "Sales", "Fintech"],
    postedDaysAgo: 8,
  },
  {
    slug: "finance-manager-meridian",
    companySlug: "meridian-media",
    title: "Finance Manager",
    function: "FINANCE",
    level: "MID",
    arrangement: "HYBRID",
    locationCity: "Brooklyn, NY",
    salaryMin: 110000,
    salaryMax: 140000,
    summary:
      "Own the numbers behind journalism that matters — planning, budgeting, and insight.",
    description:
      "You'll be the financial partner to our editorial and product teams — running planning and budgeting, and helping leaders make smart calls with clear analysis.",
    responsibilities: [
      "Own budgeting, forecasting, and reporting",
      "Partner with department leaders on their numbers",
      "Improve financial processes and tooling",
    ],
    qualifications: [
      "5+ years in finance or FP&A",
      "Strong modeling and communication skills",
      "Interest in media and mission-driven work",
    ],
    benefits: [
      "Hybrid in Brooklyn",
      "Equity + 401(k)",
      "Generous PTO",
    ],
    tags: ["Finance", "Media", "FP&A", "Hybrid"],
    postedDaysAgo: 16,
  },
  {
    slug: "vp-finance-solstice",
    companySlug: "solstice",
    title: "VP of Finance",
    function: "FINANCE",
    level: "VP",
    arrangement: "REMOTE",
    locationCity: "Remote (US)",
    salaryMin: 260000,
    salaryMax: 330000,
    summary:
      "Lead finance for a clean-energy company scaling access to community solar.",
    description:
      "You'll own finance end to end — strategy, planning, and the systems that let us grow responsibly while widening access to clean energy. A key partner to the CEO.",
    responsibilities: [
      "Own financial strategy, planning, and reporting",
      "Build and lead the finance team",
      "Partner with leadership on growth and fundraising",
    ],
    qualifications: [
      "10+ years in finance, 4+ in leadership",
      "Experience scaling finance at a growth company",
      "Commitment to clean-energy access",
    ],
    benefits: [
      "Remote-first leadership role",
      "Executive equity + bonus",
      "Comprehensive benefits",
    ],
    tags: ["Leadership", "Finance", "Climate", "Remote"],
    postedDaysAgo: 9,
  },
];

async function main() {
  console.log("🌱 Seeding Lean In Jobs…");

  // Idempotent: clear child rows then parents so re-runs are clean.
  await prisma.application.deleteMany();
  await prisma.savedJob.deleteMany();
  await prisma.job.deleteMany();
  await prisma.company.deleteMany();

  const companyIdBySlug = new Map<string, string>();
  for (const c of companies) {
    const created = await prisma.company.create({ data: c });
    companyIdBySlug.set(c.slug, created.id);
  }
  console.log(`  ✓ ${companies.length} companies`);

  for (const j of jobs) {
    const { companySlug, postedDaysAgo, ...rest } = j;
    const companyId = companyIdBySlug.get(companySlug);
    if (!companyId) throw new Error(`Unknown company slug: ${companySlug}`);
    await prisma.job.create({
      data: {
        ...rest,
        companyId,
        postedAt: daysAgo(postedDaysAgo),
      },
    });
  }
  console.log(`  ✓ ${jobs.length} jobs`);
  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
