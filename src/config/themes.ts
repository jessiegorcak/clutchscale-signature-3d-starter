export type HeroSceneType =
  | "light-stream"
  | "monolith-cluster"
  | "particle-morph"
  | "holographic-globe";

export interface WorkflowNode {
  id: string;
  title: string;
  subtitle: string;
  status: "active" | "condition" | "waiting" | "logged";
  metric?: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: string;
  color?: string;
}

export interface WorkflowRunLog {
  time: string;
  name: string;
  duration: string;
  ok: boolean;
}

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  deliverables: string[];
  metric: string;
}

export interface StoryChapter {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  statLabel: string;
  statValue: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  sector: string;
  title: string;
  result: string;
  palette: [string, string, string];
  tags: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  featured?: boolean;
  features: string[];
  cta: string;
}

export interface BrandTheme {
  id: "kit" | "relay" | "astra" | "summit";
  name: string;
  tagline: string;
  statusPill: string;
  heroScene: HeroSceneType;
  colors: {
    bg: string;
    bgElevated: string;
    surface: string;
    border: string;
    text: string;
    textMuted: string;
    accent: string;
    accentSecondary: string;
    accentText: string;
    glow: string;
  };
  scenePalette: {
    background: string;
    fog: string;
    primary: string;
    secondary: string;
    tertiary: string;
    ambientIntensity: number;
    bloomIntensity: number;
    bloomThreshold: number;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    footnote: string;
  };
  workflow: {
    headerTitle: string;
    headerMeta: string;
    statusLabel: string;
    nodes: WorkflowNode[];
    edges: WorkflowEdge[];
    runs: WorkflowRunLog[];
  };
  chapters: StoryChapter[];
  services: ServiceItem[];
  caseStudies: CaseStudyItem[];
  testimonials: TestimonialItem[];
  pricing: PricingTier[];
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: string;
    responseTime: string;
  };
}

export const BRAND_THEMES: Record<BrandTheme["id"], BrandTheme> = {
  kit: {
    id: "kit",
    name: "Signature 3D",
    tagline: "Flagship WebGL & Immersive Web Architecture",
    statusPill: "60fps engine · WebGL + HTML",
    heroScene: "monolith-cluster",
    colors: {
      bg: "#05070c",
      bgElevated: "#0b101b",
      surface: "rgba(13, 19, 32, 0.72)",
      border: "rgba(148, 163, 184, 0.16)",
      text: "#f8fafc",
      textMuted: "#94a3b8",
      accent: "#38f2b8",
      accentSecondary: "#818cf8",
      accentText: "#04120d",
      glow: "rgba(56, 242, 184, 0.25)",
    },
    scenePalette: {
      background: "#05070c",
      fog: "#05070c",
      primary: "#38f2b8",
      secondary: "#818cf8",
      tertiary: "#22d3ee",
      ambientIntensity: 0.45,
      bloomIntensity: 0.42,
      bloomThreshold: 0.84,
    },
    hero: {
      eyebrow: "agency kit · $5k–$60k builds",
      headline: "Websites that feel like",
      headlineItalic: "living worlds.",
      subheadline:
        "Production-grade 3D scenes, custom GLSL shaders, and scroll-driven camera rails paired with instant navigation and semantic HTML so buyers never hunt for answers.",
      primaryCta: "Explore Live Demos",
      secondaryCta: "Inspect Section Library",
      footnote: "adaptive GPU tiers · reduced-motion ready · zero white-outs",
    },
    workflow: {
      headerTitle: "Client build pipeline",
      headerMeta: "4 stages · automated QA",
      statusLabel: "running",
      nodes: [
        { id: "brief", title: "Brand tokens", subtitle: "themes.ts", status: "active", x: 14, y: 48 },
        { id: "scene", title: "3D Scene + Rail", subtitle: "R3F + GLSL", status: "condition", x: 47, y: 26 },
        { id: "qa", title: "60fps + A11y QA", subtitle: "Playwright", status: "logged", x: 47, y: 72 },
        { id: "ship", title: "Edge Deploy", subtitle: "Railway / CDN", status: "waiting", metric: "1.8s LCP", x: 83, y: 48 },
      ],
      edges: [
        { from: "brief", to: "scene", label: "tokens" },
        { from: "brief", to: "qa", label: "a11y" },
        { from: "scene", to: "ship", label: "60fps" },
        { from: "qa", to: "ship", label: "0 errors" },
      ],
      runs: [
        { time: "00:01:12", name: "relay-neon-build", duration: "118 ms", ok: true },
        { time: "00:04:40", name: "astra-monolith-qa", duration: "1.9 s", ok: true },
        { time: "00:09:05", name: "summit-estate-deploy", duration: "420 ms", ok: true },
      ],
    },
    chapters: [
      {
        id: "ch-1",
        index: "01",
        eyebrow: "Scroll-driven camera rail",
        title: "Fluid cinema without trapping the user.",
        body: "A Catmull-Rom 3D camera rail glides smoothly through floating structures as visitors scroll, while a persistent fast-nav lets decision-makers jump straight to pricing or booking in one click.",
        statLabel: "Frame target",
        statValue: "60 FPS",
      },
      {
        id: "ch-2",
        index: "02",
        eyebrow: "Adaptive GPU tiers",
        title: "Flagship on M3 Pro. Crisp on a mid-range phone.",
        body: "Automatic hardware detection scales DPR, particle density, and post-processing per device—and falls back gracefully to a rich architectural layer for reduced-motion or no-WebGL browsers.",
        statLabel: "Exposure safety",
        statValue: "ACES Clamped",
      },
      {
        id: "ch-3",
        index: "03",
        eyebrow: "Single-file re-skin",
        title: "One theme config turns the kit into a new brand.",
        body: "Colors, typography, 3D scene palette, bloom caps, workflow nodes, and copy all flow from src/config/themes.ts so your agency can deliver bespoke $15k–$60k sites in days, not months.",
        statLabel: "SEO layer",
        statValue: "100% Real HTML",
      },
    ],
    services: [
      {
        id: "s-1",
        badge: "01 / 3D HERO",
        title: "Custom WebGL & GLSL Hero Worlds",
        summary: "Volumetric light streams, floating glass monoliths, particle morph logos, and holographic globes engineered to load fast and stay sharp.",
        deliverables: ["Custom vertex/fragment shaders", "Clamped ACES bloom", "Mobile touch parallax"],
        metric: "< 180KB shader core",
      },
      {
        id: "s-2",
        badge: "02 / SYSTEMS",
        title: "Interactive Product & Workflow Panels",
        summary: "Live node graphs, real-time telemetry, and interactive configurators that prove technical authority within the first 5 seconds.",
        deliverables: ["Animated SVG/WebGL pipelines", "Clickable state previews", "CRM & booking hooks"],
        metric: "+3.2x time on page",
      },
      {
        id: "s-3",
        badge: "03 / PERFORMANCE",
        title: "Lighthouse-Minded 3D Architecture",
        summary: "Dynamic-imported canvases, KTX2/Draco asset loaders, semantic HTML content layers, and full keyboard/screen-reader accessibility.",
        deliverables: ["Zero-layout-shift preload", "Full metadata & sitemap", "Automated Playwright QA"],
        metric: "0 console errors",
      },
    ],
    caseStudies: [
      {
        id: "cs-1",
        client: "Relay Automation",
        sector: "AI Operations / SaaS",
        title: "Neon light-stream launch site with live workflow node inspector.",
        result: "+214% qualified demos",
        palette: ["#b8ff2c", "#00f5a0", "#07140f"],
        tags: ["Light-Stream GLSL", "Workflow Panel", "Next.js"],
      },
      {
        id: "cs-2",
        client: "Astra Spatial",
        sector: "Creative Tech Studio",
        title: "Scroll-driven floating monolith world with holographic glass.",
        result: "Awwwards-grade showcase",
        palette: ["#818cf8", "#22d3ee", "#090d1f"],
        tags: ["Camera Rail", "Transmission Glass", "GSAP"],
      },
      {
        id: "cs-3",
        client: "Summit Estates",
        sector: "Luxury Local Services",
        title: "Architectural 3D estate systems experience for high-ticket homeowners.",
        result: "$42k avg. ticket size",
        palette: ["#e5b869", "#93c5fd", "#14110e"],
        tags: ["Holographic Globe", "Instant Booking", "Local SEO"],
      },
    ],
    testimonials: [
      {
        quote: "Prospects literally pause our sales calls to ask how we built the site. It paid for itself in the first ten days.",
        author: "Marcus Vance",
        role: "Founder",
        company: "Relay Systems",
      },
      {
        quote: "Finally a 3D agency site that looks like an Awwwards winner without making buyers fight the scroll to find pricing.",
        author: "Elena Rostova",
        role: "VP of Brand",
        company: "Astra Spatial",
      },
      {
        quote: "We're a luxury mechanical & smart-home firm—having a site this sharp separated us from every local competitor overnight.",
        author: "Devon Gallagher",
        role: "Managing Partner",
        company: "Summit Estates",
      },
      {
        quote: "60fps on my laptop, silky on my iPhone, and our organic rankings climbed because every word is real semantic HTML.",
        author: "Priya Nair",
        role: "Head of Growth",
        company: "Northstar Logistics",
      },
    ],
    pricing: [
      {
        id: "p-launch",
        name: "Signature Landing",
        price: "$7,500",
        cadence: "2-week sprint",
        tagline: "High-converting 3D hero + full one-page conversion architecture.",
        features: [
          "1 bespoke WebGL hero scene",
          "Custom brand theme tokens",
          "Interactive booking & CRM hook",
          "Mobile touch + reduced-motion fallback",
        ],
        cta: "Start a Sprint",
      },
      {
        id: "p-flagship",
        name: "Flagship 3D Experience",
        price: "$22,000",
        cadence: "4–6 weeks",
        tagline: "Multi-chapter scroll camera rail, custom GLSL shaders & live product UI.",
        featured: true,
        features: [
          "Scroll-driven 3D camera rail",
          "Custom GLSL shaders & hover distortion",
          "Live workflow / configurator panel",
          "KTX2/Draco custom 3D model pipeline",
          "Full Playwright & performance QA",
        ],
        cta: "Book Flagship Build",
      },
      {
        id: "p-enterprise",
        name: "Enterprise World & App",
        price: "$45k–$60k",
        cadence: "8–12 weeks",
        tagline: "Bespoke 3D art direction, custom backend, client portal & AI agents.",
        features: [
          "Custom sculpted GLB environments",
          "Full-stack Next.js + API + Auth",
          "AI voice/chat concierge integration",
          "Dedicated SLA & Troubleshooter bot",
        ],
        cta: "Request Architecture Call",
      },
    ],
    contact: {
      eyebrow: "Start a flagship build",
      title: "Ready to ship a site competitors can't copy?",
      subtitle: "Pick a slot or drop your scope—we respond with a live visual concept plan within 24 hours.",
      email: "builds@signature3d.agency",
      responseTime: "Avg. response: < 4 hours",
    },
  },

  relay: {
    id: "relay",
    name: "Relay",
    tagline: "Autonomous Workflow & AI Operations",
    statusPill: "all systems normal",
    heroScene: "light-stream",
    colors: {
      bg: "#040706",
      bgElevated: "#09110e",
      surface: "rgba(9, 17, 14, 0.78)",
      border: "rgba(184, 255, 44, 0.18)",
      text: "#f4fbf7",
      textMuted: "#8ca398",
      accent: "#c8ff3d",
      accentSecondary: "#00f5a0",
      accentText: "#051008",
      glow: "rgba(200, 255, 61, 0.25)",
    },
    scenePalette: {
      background: "#040706",
      fog: "#040706",
      primary: "#c8ff3d",
      secondary: "#00e68a",
      tertiary: "#14b8a6",
      ambientIntensity: 0.35,
      bloomIntensity: 0.48,
      bloomThreshold: 0.82,
    },
    hero: {
      eyebrow: "open beta / 240 apps connected",
      headline: "The handoffs run",
      headlineItalic: "themselves.",
      subheadline:
        "Relay runs the steps between your apps and only pings a person when it matters. Zero brittle zaps, full audit trails, sub-second execution.",
      primaryCta: "Start free",
      secondaryCta: "Watch a build, 2 minutes",
      footnote: "free for 14 days / no card / no call with sales",
    },
    workflow: {
      headerTitle: "Refunds over 5000",
      headerMeta: "3 steps / 1 branch",
      statusLabel: "running",
      nodes: [
        { id: "n1", title: "Refund created", subtitle: "stripe", status: "active", x: 14, y: 48 },
        { id: "n2", title: "Amount over 5000", subtitle: "condition", status: "condition", x: 48, y: 26 },
        { id: "n3", title: "Log to warehouse", subtitle: "postgres", status: "logged", x: 48, y: 74 },
        { id: "n4", title: "Ask finance", subtitle: "waiting on a yes", status: "waiting", metric: "• 38 min", x: 84, y: 48 },
      ],
      edges: [
        { from: "n1", to: "n2", label: "true" },
        { from: "n1", to: "n3", label: "else" },
        { from: "n2", to: "n4", label: "approve" },
        { from: "n3", to: "n4", label: "sync" },
      ],
      runs: [
        { time: "00:01:02", name: "refunds over 5000", duration: "129 ms", ok: true },
        { time: "00:38:57", name: "weekly export", duration: "2.1 s", ok: true },
        { time: "00:51:14", name: "invoice reminder", duration: "418 ms", ok: true },
      ],
    },
    chapters: [
      {
        id: "r-1",
        index: "01",
        eyebrow: "Deterministic routing",
        title: "Every webhook verified, branched, and logged.",
        body: "Connect Stripe, Postgres, Slack, HubSpot, and internal APIs with typed contracts and automatic retries—so high-stakes finance and ops flows never silently drop.",
        statLabel: "Median latency",
        statValue: "129 ms",
      },
      {
        id: "r-2",
        index: "02",
        eyebrow: "Human-in-the-loop",
        title: "Escalate only when judgment is required.",
        body: "When an approval exceeds threshold, Relay pauses cleanly, pings finance with full context, and resumes the exact branch the instant they tap approve.",
        statLabel: "Manual touches cut",
        statValue: "84%",
      },
      {
        id: "r-3",
        index: "03",
        eyebrow: "Observability built in",
        title: "Replay any run from any step in one click.",
        body: "Every payload, branch decision, and side effect is indexed for instant replay—no digging through scattered server logs at 2 AM.",
        statLabel: "Connected apps",
        statValue: "240+",
      },
    ],
    services: [
      {
        id: "rs-1",
        badge: "01 / REVENUE OPS",
        title: "Billing, Refunds & Escalation Flows",
        summary: "Guardrails on high-value refunds, failed invoices, and enterprise renewals with instant Slack/email approvals.",
        deliverables: ["Stripe + NetSuite sync", "Threshold approval gates", "Immutable audit trail"],
        metric: "99.99% delivery",
      },
      {
        id: "rs-2",
        badge: "02 / DATA PIPELINES",
        title: "Warehouse & CRM Synchronization",
        summary: "Bi-directional sync between Postgres, Snowflake, and your CRM with schema validation and dead-letter recovery.",
        deliverables: ["Sub-second CDC triggers", "Automatic backoff retries", "Schema drift alerts"],
        metric: "12M+ events/mo",
      },
      {
        id: "rs-3",
        badge: "03 / AI AGENTS",
        title: "Bounded Agent Handoffs",
        summary: "Let AI triage tickets, enrich leads, and draft replies inside strict policy boundaries before anything touches a customer.",
        deliverables: ["Confidence thresholds", "One-tap human override", "Cost & token telemetry"],
        metric: "4.6x faster triage",
      },
    ],
    caseStudies: [
      {
        id: "rcs-1",
        client: "Kestrel Pay",
        sector: "Fintech Infrastructure",
        title: "Automated high-value refund approvals across 14 regional finance teams.",
        result: "38 min -> 4 min SLA",
        palette: ["#c8ff3d", "#00e68a", "#07140e"],
        tags: ["Stripe", "Postgres", "Slack Approvals"],
      },
      {
        id: "rcs-2",
        client: "FreightPulse",
        sector: "North American Logistics",
        title: "Live customs & dispatch exception routing for 600+ active loads.",
        result: "$310k/yr ops saved",
        palette: ["#00f5a0", "#14b8a6", "#051211"],
        tags: ["Webhooks", "EDI Sync", "AI Triage"],
      },
      {
        id: "rcs-3",
        client: "Vektor Cloud",
        sector: "Developer Tools",
        title: "Zero-touch enterprise onboarding from signed contract to provisioned cluster.",
        result: "100% automated",
        palette: ["#a3e635", "#34d399", "#081209"],
        tags: ["Provisioning", "Billing", "Telemetry"],
      },
    ],
    testimonials: [
      {
        quote: "We ripped out 47 fragile zaps and moved everything into Relay in a weekend. Zero missed webhooks since.",
        author: "Toby Lindqvist",
        role: "CTO",
        company: "Kestrel Pay",
      },
      {
        quote: "The human-in-the-loop pause for $5k+ refunds alone saved us from two costly mistakes in the first month.",
        author: "Hannah Morales",
        role: "VP Finance",
        company: "FreightPulse",
      },
      {
        quote: "Our ops team can actually see every branch live instead of guessing why a CRM record didn't update.",
        author: "Samir Patel",
        role: "Head of RevOps",
        company: "Vektor Cloud",
      },
    ],
    pricing: [
      {
        id: "rp-1",
        name: "Starter",
        price: "$0",
        cadence: "14-day full trial",
        tagline: "Test live workflows across 240+ apps with zero sales friction.",
        features: ["10,000 runs / month", "Unlimited branches", "7-day run replay", "Community support"],
        cta: "Start Free",
      },
      {
        id: "rp-2",
        name: "Growth",
        price: "$290",
        cadence: "per month",
        tagline: "For revenue and operations teams automating mission-critical handoffs.",
        featured: true,
        features: ["250,000 runs / month", "Human approval gates", "90-day replay & audit", "Dedicated Slack channel"],
        cta: "Deploy Growth",
      },
      {
        id: "rp-3",
        name: "Scale",
        price: "$1,400",
        cadence: "per month",
        tagline: "Dedicated workers, SOC2 controls, and custom enterprise connectors.",
        features: ["Unlimited runs", "VPC & SSO/SAML", "99.99% uptime SLA", "Solutions engineer"],
        cta: "Talk to Engineering",
      },
    ],
    contact: {
      eyebrow: "Deploy your first handoff",
      title: "Put your ops on autopilot today.",
      subtitle: "Book a 15-minute live build session and leave with your first production workflow running.",
      email: "ops@relay.systems",
      responseTime: "Live build slots open this week",
    },
  },

  astra: {
    id: "astra",
    name: "Astra Spatial",
    tagline: "Futuristic 3D Brand Worlds & Interactive Interfaces",
    statusPill: "studio · accepting Q1 commissions",
    heroScene: "monolith-cluster",
    colors: {
      bg: "#050712",
      bgElevated: "#0c1026",
      surface: "rgba(12, 16, 38, 0.72)",
      border: "rgba(129, 140, 248, 0.22)",
      text: "#f5f7ff",
      textMuted: "#9aa5ce",
      accent: "#7dd3fc",
      accentSecondary: "#a78bfa",
      accentText: "#060918",
      glow: "rgba(125, 211, 252, 0.28)",
    },
    scenePalette: {
      background: "#050712",
      fog: "#050712",
      primary: "#7dd3fc",
      secondary: "#a78bfa",
      tertiary: "#38f2b8",
      ambientIntensity: 0.45,
      bloomIntensity: 0.44,
      bloomThreshold: 0.84,
    },
    hero: {
      eyebrow: "spatial web studio · los angeles / vancouver",
      headline: "Interfaces that defy",
      headlineItalic: "flat screens.",
      subheadline:
        "Floating 3D architecture, volumetric depth, and fluid camera choreography crafted so visitors forget they're browsing a webpage—while every answer stays one click away.",
      primaryCta: "Commission a World",
      secondaryCta: "View Selected Works",
      footnote: "awwwards-grade craft · 60fps desktop & mobile · real SEO",
    },
    workflow: {
      headerTitle: "Spatial production rail",
      headerMeta: "concept -> shader -> ship",
      statusLabel: "active",
      nodes: [
        { id: "a1", title: "Art Direction", subtitle: "mood + lighting", status: "active", x: 14, y: 48 },
        { id: "a2", title: "GLSL & Glass", subtitle: "custom shaders", status: "condition", x: 48, y: 26 },
        { id: "a3", title: "Camera Rail", subtitle: "scroll sync", status: "logged", x: 48, y: 74 },
        { id: "a4", title: "Global Launch", subtitle: "60fps verified", status: "waiting", metric: "98 Perf", x: 84, y: 48 },
      ],
      edges: [
        { from: "a1", to: "a2", label: "lookdev" },
        { from: "a1", to: "a3", label: "pacing" },
        { from: "a2", to: "a4", label: "bake" },
        { from: "a3", to: "a4", label: "qa" },
      ],
      runs: [
        { time: "00:02:18", name: "monolith-fresnel-pass", duration: "16.4 ms", ok: true },
        { time: "00:11:42", name: "mobile-tier-verify", duration: "1.4 s", ok: true },
        { time: "00:24:09", name: "ktx2-texture-pack", duration: "390 ms", ok: true },
      ],
    },
    chapters: [
      {
        id: "ac-1",
        index: "01",
        eyebrow: "Floating architecture",
        title: "Depth you feel the moment the cursor moves.",
        body: "Refractive monoliths, holographic wireframes, and soft atmospheric lighting respond to scroll and touch with physical inertia—never jerky, never washed out.",
        statLabel: "Avg. engagement",
        statValue: "4m 18s",
      },
      {
        id: "ac-2",
        index: "02",
        eyebrow: "Choreographed narrative",
        title: "Every scroll chapter frames a clear conversion moment.",
        body: "Motion serves comprehension. Each camera waypoint pairs with crisp typography, scannable proof, and instant jump controls for executives in a hurry.",
        statLabel: "Bounce reduction",
        statValue: "-46%",
      },
      {
        id: "ac-3",
        index: "03",
        eyebrow: "Engineered to scale",
        title: "Built on Next.js, TypeScript, and modular theme tokens.",
        body: "No throwaway agency prototypes. Your marketing team gets a clean, maintainable codebase with instant previews, analytics, and effortless content updates.",
        statLabel: "Accessibility",
        statValue: "WCAG AA",
      },
    ],
    services: [
      {
        id: "as-1",
        badge: "01 / FLAGSHIP SITES",
        title: "Spatial Product Launches",
        summary: "Category-defining launch sites for AI, hardware, and venture-backed startups ready to look ten times their headcount.",
        deliverables: ["Bespoke 3D hero & camera rail", "Interactive product story", "Press & investor kit"],
        metric: "3–5 week turnaround",
      },
      {
        id: "as-2",
        badge: "02 / SHADER LAB",
        title: "Custom GLSL & Material Systems",
        summary: "Holographic glass, liquid chrome, particle morph logos, and WebGL image distortion tuned to your exact brand palette.",
        deliverables: ["Custom fragment shaders", "Adaptive mobile fallback", "Zero-blowout lighting"],
        metric: "60fps locked",
      },
      {
        id: "as-3",
        badge: "03 / DESIGN SYSTEMS",
        title: "3D + UI Component Libraries",
        summary: "Reusable React Three Fiber + Framer Motion component kits so your internal team can ship new pages at studio quality.",
        deliverables: ["Tokenized theme architecture", "Storybook/kit gallery", "Team handoff workshop"],
        metric: "100% typed TS",
      },
    ],
    caseStudies: [
      {
        id: "acs-1",
        client: "Helios Robotics",
        sector: "Autonomous Hardware",
        title: "Floating actuator disassembly synced to a 6-chapter scroll rail.",
        result: "$18M Series A closed",
        palette: ["#7dd3fc", "#a78bfa", "#070b1d"],
        tags: ["Camera Rail", "GLB + Draco", "GSAP"],
      },
      {
        id: "acs-2",
        client: "Aether Audio",
        sector: "Spatial Sound",
        title: "Particle-morph acoustic emblem reacting to cursor velocity.",
        result: "14k waitlist in 72h",
        palette: ["#38f2b8", "#60a5fa", "#06111c"],
        tags: ["Particle Morph", "GLSL", "Framer Motion"],
      },
      {
        id: "acs-3",
        client: "Lumina Bio",
        sector: "Frontier Biotech",
        title: "Holographic molecular lattice with instant clinical-trial fast-nav.",
        result: "3.8x partner inquiries",
        palette: ["#c084fc", "#38bdf8", "#10081f"],
        tags: ["Holographic Shader", "A11y", "Next.js"],
      },
    ],
    testimonials: [
      {
        quote: "Investors brought up our website in four separate partner meetings. It instantly positioned us as the category leader.",
        author: "Julian Park",
        role: "Co-Founder & CEO",
        company: "Helios Robotics",
      },
      {
        quote: "The balance between jaw-dropping 3D and effortless navigation is the best I have seen from any studio.",
        author: "Claire Beaumont",
        role: "Creative Director",
        company: "Aether Audio",
      },
      {
        quote: "Even on an older Android phone in our lab, the site loaded fast and felt completely intentional.",
        author: "Dr. Aris Thorne",
        role: "Chief Scientist",
        company: "Lumina Bio",
      },
    ],
    pricing: [
      {
        id: "ap-1",
        name: "Launch World",
        price: "$14,000",
        cadence: "3 weeks",
        tagline: "Flagship one-page 3D experience for seed & Series A launches.",
        features: ["Custom 3D hero scene", "Scroll story + services", "WebGL case study cards", "Full SEO & mobile QA"],
        cta: "Reserve Launch Slot",
      },
      {
        id: "ap-2",
        name: "Full Spatial Brand",
        price: "$32,000",
        cadence: "6 weeks",
        tagline: "Multi-scene camera rail, custom shaders, and full design system.",
        featured: true,
        features: ["Multi-chapter 3D camera rail", "Custom GLB & GLSL shaders", "Interactive product showcase", "Design system & CMS ready"],
        cta: "Commission Studio",
      },
      {
        id: "ap-3",
        name: "Flagship + Product",
        price: "$58,000",
        cadence: "10 weeks",
        tagline: "Bespoke 3D marketing world integrated with your live web application.",
        features: ["Dedicated 3D art director", "Full-stack app & auth", "Custom AI concierge", "Ongoing performance SLA"],
        cta: "Schedule Executive Call",
      },
    ],
    contact: {
      eyebrow: "Q1 commissions open",
      title: "Let's build the site your industry benchmarks against.",
      subtitle: "Share your launch timeline and we'll prepare a tailored 3D lookdev treatment within 48 hours.",
      email: "studio@astraspatial.co",
      responseTime: "2 studio slots remaining",
    },
  },

  summit: {
    id: "summit",
    name: "Summit Estates",
    tagline: "Architectural Climate, Hydronics & Smart-Home Systems",
    statusPill: "24/7 concierge dispatch · greater vancouver",
    heroScene: "holographic-globe",
    colors: {
      bg: "#0b0a09",
      bgElevated: "#151210",
      surface: "rgba(21, 18, 16, 0.8)",
      border: "rgba(229, 184, 105, 0.22)",
      text: "#faf6f0",
      textMuted: "#b4a89a",
      accent: "#e5b869",
      accentSecondary: "#93c5fd",
      accentText: "#161109",
      glow: "rgba(229, 184, 105, 0.24)",
    },
    scenePalette: {
      background: "#0b0a09",
      fog: "#0b0a09",
      primary: "#e5b869",
      secondary: "#93c5fd",
      tertiary: "#f59e0b",
      ambientIntensity: 0.45,
      bloomIntensity: 0.36,
      bloomThreshold: 0.86,
    },
    hero: {
      eyebrow: "luxury residential engineering · licensed & bonded",
      headline: "Precision climate for",
      headlineItalic: "architectural homes.",
      subheadline:
        "Whisper-quiet geothermal, radiant hydronics, and whole-estate smart automation—engineered, installed, and monitored 24/7 for custom homes from West Vancouver to Whistler.",
      primaryCta: "Book Estate Assessment",
      secondaryCta: "See Live Diagnostics",
      footnote: "same-day concierge dispatch · 10-year workmanship warranty",
    },
    workflow: {
      headerTitle: "24/7 Estate Telemetry",
      headerMeta: "live sensor -> dispatch",
      statusLabel: "monitoring",
      nodes: [
        { id: "s1", title: "Zone Sensor", subtitle: "radiant loop", status: "active", x: 14, y: 48 },
        { id: "s2", title: "Pressure Drop", subtitle: "auto-check", status: "condition", x: 48, y: 26 },
        { id: "s3", title: "Log Maintenance", subtitle: "estate record", status: "logged", x: 48, y: 74 },
        { id: "s4", title: "Dispatch Tech", subtitle: "concierge van", status: "waiting", metric: "ETA 42m", x: 84, y: 48 },
      ],
      edges: [
        { from: "s1", to: "s2", label: "alert" },
        { from: "s1", to: "s3", label: "normal" },
        { from: "s2", to: "s4", label: "priority" },
        { from: "s3", to: "s4", label: "brief" },
      ],
      runs: [
        { time: "00:04:11", name: "west-van-hydronic-check", duration: "84 ms", ok: true },
        { time: "00:19:30", name: "whistler-snowmelt-sync", duration: "210 ms", ok: true },
        { time: "00:45:02", name: "air-quality-calibration", duration: "145 ms", ok: true },
      ],
    },
    chapters: [
      {
        id: "sc-1",
        index: "01",
        eyebrow: "Invisible comfort",
        title: "Engineered around architecture, never bolted on.",
        body: "Linear slot diffusers, silent variable-speed heat pumps, and zoned radiant slabs preserve clean sightlines while holding every room within 0.5°C year-round.",
        statLabel: "Acoustic rating",
        statValue: "19 dBA",
      },
      {
        id: "sc-2",
        index: "02",
        eyebrow: "Proactive monitoring",
        title: "We catch a valve drift before you ever feel a chill.",
        body: "Optional estate telemetry watches boiler pressure, humidity, and snow-melt loops around the clock—automatically dispatching a certified technician when needed.",
        statLabel: "Emergency ETA",
        statValue: "< 60 min",
      },
      {
        id: "sc-3",
        index: "03",
        eyebrow: "White-glove execution",
        title: "Clean-room installs with transparent fixed quotes.",
        body: "From custom-home blueprints with your architect to turnkey mechanical room retrofits, every project ships with digital as-builts and a 10-year workmanship guarantee.",
        statLabel: "Estates served",
        statValue: "420+",
      },
    ],
    services: [
      {
        id: "ss-1",
        badge: "01 / HYDRONICS & GEOTHERMAL",
        title: "Radiant Floors & Snow-Melt Systems",
        summary: "High-efficiency condensing boilers, geothermal loops, and heated driveways built for Pacific Northwest and alpine winters.",
        deliverables: ["Full heat-loss engineering", "Manifold room craftsmanship", "10-year warranty"],
        metric: "Up to 45% energy cut",
      },
      {
        id: "ss-2",
        badge: "02 / ARCHITECTURAL HVAC",
        title: "Whisper-Quiet VRF & Air Quality",
        summary: "Hospital-grade HEPA filtration, ERV fresh-air exchange, and hidden linear diffusers for modern glass-and-concrete residences.",
        deliverables: ["Room-by-room zoning", "Wildfire smoke filtration", "Smart-home integration"],
        metric: "19 dBA whisper mode",
      },
      {
        id: "ss-3",
        badge: "03 / CONCIERGE CARE",
        title: "24/7 Estate Monitoring & Priority Service",
        summary: "Annual seasonal tuning, remote diagnostics, and guaranteed priority dispatch for primary residences and vacation chalets.",
        deliverables: ["Bi-annual tune-ups", "24/7 telemetry alerts", "Priority technician line"],
        metric: "99.8% first-visit fix",
      },
    ],
    caseStudies: [
      {
        id: "scs-1",
        client: "British Properties Residence",
        sector: "8,400 sq ft New Build",
        title: "14-zone geothermal radiant slab + hidden linear cooling.",
        result: "42% lower utility cost",
        palette: ["#e5b869", "#93c5fd", "#15120e"],
        tags: ["Geothermal", "Hydronics", "Smart Zoning"],
      },
      {
        id: "scs-2",
        client: "Kadenwood Alpine Chalet",
        sector: "Whistler Luxury Home",
        title: "Automated driveway snow-melt & remote chalet climate telemetry.",
        result: "Zero winter callouts",
        palette: ["#f59e0b", "#60a5fa", "#14110d"],
        tags: ["Snow-Melt", "24/7 Telemetry", "Boilers"],
      },
      {
        id: "scs-3",
        client: "Shaughnessy Heritage Retrofit",
        sector: "1920s Estate",
        title: "Zero-demolition high-velocity cooling & museum-grade humidity control.",
        result: "Completed in 11 days",
        palette: ["#d4a373", "#a5b4fc", "#171310"],
        tags: ["Heritage Retrofit", "Air Quality", "Quiet VRF"],
      },
    ],
    testimonials: [
      {
        quote: "Their mechanical room looks like a Swiss watch. Our architect immediately put Summit on every future custom build.",
        author: "Catherine & David Reid",
        role: "Homeowners",
        company: "West Vancouver",
      },
      {
        quote: "When a sensor flagged low glycol pressure at our Whistler place while we were in Europe, they fixed it before we even landed.",
        author: "Grant Holloway",
        role: "Estate Owner",
        company: "Kadenwood, Whistler",
      },
      {
        quote: "Clean boots, fixed pricing, zero surprises. Easily the most professional mechanical team we've worked with.",
        author: "Nadia Kowalski",
        role: "Principal Architect",
        company: "Kowalski Studio",
      },
    ],
    pricing: [
      {
        id: "sp-1",
        name: "Estate Diagnostic",
        price: "$350",
        cadence: "credited toward build",
        tagline: "Thermal imaging, airflow audit, and full mechanical engineering report.",
        features: ["Thermal camera inspection", "Load & efficiency report", "Fixed-price upgrade options", "Same-week scheduling"],
        cta: "Book Diagnostic",
      },
      {
        id: "sp-2",
        name: "Turnkey Climate Upgrade",
        price: "$18,500+",
        cadence: "fixed proposal",
        tagline: "High-efficiency heat pump, ERV air quality, and smart zoning installed cleanly.",
        featured: true,
        features: ["Whisper-quiet VRF / heat pump", "HEPA + wildfire filtration", "Smart-home app control", "10-year parts & labour"],
        cta: "Request Fixed Quote",
      },
      {
        id: "sp-3",
        name: "Concierge Care Plan",
        price: "$185",
        cadence: "per month",
        tagline: "Year-round monitoring, seasonal tune-ups, and priority 60-minute dispatch.",
        features: ["24/7 telemetry monitoring", "Spring & fall precision tune", "Priority emergency line", "15% off upgrades"],
        cta: "Enroll Residence",
      },
    ],
    contact: {
      eyebrow: "White-glove consultation",
      title: "Schedule your private estate assessment.",
      subtitle: "Book online in 30 seconds or connect your architect directly with our lead mechanical engineer.",
      email: "concierge@summitestates.ca",
      responseTime: "Same-day confirmation",
    },
  },
};
