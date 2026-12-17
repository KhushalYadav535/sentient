export type SubIconType =
  | "clipboard-check"
  | "cubes"
  | "ai-chip"
  | "layers"
  | "rocket"
  | "trend-up"
  | "binoculars"
  | "target"
  | "users-group"
  | "gear"
  | "knight"
  | "coins"
  | "team"
  | "inventory"
  | "warning"
  | "docs"
  | "speed-check"
  | "robot"
  | "link"
  | "database"
  | "crosshair"
  | "productivity"
  | "globe"
  | "funnel"
  | "lightbulb"
  | "headset"
  | "route"
  | "monitor-check"
  | "search"
  | "users-star"
  | "bar-x";

export type BadgeTone =
  | "amber"
  | "indigo"
  | "purple"
  | "teal"
  | "orange"
  | "blue"
  | "green"
  | "cyan"
  | "violet"
  | "red"
  | "pink"
  | "rose";

export type HeaderIconType = "idea" | "control" | "timer" | "compass" | "alert-gear";

export interface SubIslandOption {
  id: string;
  labelLines: string[];
  fullLabel: string;
  badgeTone: BadgeTone;
  icon: SubIconType;
  description: string;
  deliverables: string[];
  /** Exact bounding box (in % of the 16:9 stage) matching the pill slot */
  pillBox: { left: number; top: number; width: number; height: number };
  /** Clickable glass pavilion hitbox in percentages */
  buildingBox: { x: number; y: number; width: number; height: number };
  /** SVG quadratic bezier curve from central monument to pavilion (0..100 viewBox) */
  pathFromCenter: string;
  /** RGB string for glowing accents */
  glowRgb: string;
}

export interface SubIslandConfig {
  slug: string;
  headerIcon: HeaderIconType;
  title: string;
  subtitleLines: string[];
  imageSrc: string;
  imageAlt: string;
  centerLabel: string;
  centerPoint: { x: number; y: number };
  centerGlowRgb: string;
  multiSelect: boolean;
  heroTopPct: number;
  heroMaxWidthCqw: number;
  options: SubIslandOption[];
}

export const SUB_ISLANDS: Record<string, SubIslandConfig> = {
  "i-have-an-idea": {
    slug: "i-have-an-idea",
    headerIcon: "idea",
    title: "I have an idea",
    subtitleLines: [
      "Select what you want to achieve with your idea.",
      "You can choose multiple.",
    ],
    imageSrc: "/images/sd-idea-hd.webp?v=3",
    imageAlt: "My Idea — Interactive 3D Innovation Campus",
    centerLabel: "My Idea",
    centerPoint: { x: 50, y: 53 },
    centerGlowRgb: "255, 204, 72",
    multiSelect: true,
    heroTopPct: 7.5,
    heroMaxWidthCqw: 36,
    options: [
      {
        id: "validate-idea",
        labelLines: ["Validate my idea", "before investing"],
        fullLabel: "Validate my idea before investing",
        badgeTone: "amber",
        icon: "clipboard-check",
        description:
          "De-risk your investment with rapid discovery, user research, feasibility analysis, and clickable concept validation.",
        deliverables: [
          "Market & Technical Feasibility Study",
          "User Journey & Concept Wireframes",
          "Cost, Timeline & Risk Blueprint",
        ],
        pillBox: { left: 23.0, top: 26.2, width: 19.7, height: 9.8 },
        buildingBox: { x: 20.5, y: 34.5, width: 22.0, height: 15.5 },
        pathFromCenter: "M 50 53 Q 41 46 32.5 41.5",
        glowRgb: "245, 158, 11",
      },
      {
        id: "working-prototype",
        labelLines: ["Turn my idea into a", "working prototype"],
        fullLabel: "Turn my idea into a working prototype",
        badgeTone: "indigo",
        icon: "cubes",
        description:
          "Move from slides to a live, interactive proof-of-concept you can demo to stakeholders, customers, or investors.",
        deliverables: [
          "Interactive UI/UX Prototype",
          "Functional Proof-of-Concept Build",
          "Technical Architecture Specification",
        ],
        pillBox: { left: 59.3, top: 26.2, width: 20.3, height: 9.8 },
        buildingBox: { x: 56.5, y: 34.5, width: 22.5, height: 15.5 },
        pathFromCenter: "M 50 53 Q 59 46 67.5 41.5",
        glowRgb: "99, 102, 241",
      },
      {
        id: "ai-solution",
        labelLines: ["Develop an", "AI-powered solution"],
        fullLabel: "Develop an AI-powered solution",
        badgeTone: "purple",
        icon: "ai-chip",
        description:
          "Embed practical AI agents, generative workflows, RAG knowledge systems, or predictive intelligence into your concept.",
        deliverables: [
          "AI Use-Case & Model Selection",
          "RAG / Agentic Workflow Architecture",
          "Guardrails, Evaluation & Deployment",
        ],
        pillBox: { left: 4.5, top: 42.6, width: 21.1, height: 10.6 },
        buildingBox: { x: 3.5, y: 52.0, width: 25.5, height: 17.5 },
        pathFromCenter: "M 50 53 Q 34 55 18 59",
        glowRgb: "139, 92, 246",
      },
      {
        id: "digital-product",
        labelLines: ["Build a new", "application or", "digital product"],
        fullLabel: "Build a new application or digital product",
        badgeTone: "teal",
        icon: "layers",
        description:
          "Architect and engineer production-grade web, mobile, and SaaS applications built to scale reliably from day one.",
        deliverables: [
          "End-to-End Web & Mobile Engineering",
          "Scalable Cloud-Native Backend",
          "Design System & QA Automation",
        ],
        pillBox: { left: 77.7, top: 42.4, width: 19.7, height: 10.8 },
        buildingBox: { x: 70.5, y: 52.0, width: 26.0, height: 17.5 },
        pathFromCenter: "M 50 53 Q 66 55 82 59",
        glowRgb: "20, 184, 166",
      },
      {
        id: "launch-product",
        labelLines: ["Launch a new", "product or service"],
        fullLabel: "Launch a new product or service",
        badgeTone: "orange",
        icon: "rocket",
        description:
          "Accelerate go-to-market with launch-ready infrastructure, analytics telemetry, onboarding flows, and rollout readiness.",
        deliverables: [
          "Production Readiness & Security Audit",
          "Onboarding & Growth Telemetry Setup",
          "Zero-Downtime Launch Execution",
        ],
        pillBox: { left: 18.6, top: 66.2, width: 21.4, height: 10.0 },
        buildingBox: { x: 14.5, y: 74.8, width: 28.0, height: 19.5 },
        pathFromCenter: "M 50 53 Q 40 67 28.5 82",
        glowRgb: "249, 115, 22",
      },
      {
        id: "viable-business",
        labelLines: ["Transform my idea", "into a viable business"],
        fullLabel: "Transform my idea into a viable business",
        badgeTone: "blue",
        icon: "trend-up",
        description:
          "Connect product vision to unit economics, monetization models, KPI dashboards, and scalable operations.",
        deliverables: [
          "Business & Monetization Model Design",
          "KPI Framework & Executive Dashboards",
          "Phased Product & Growth Roadmap",
        ],
        pillBox: { left: 57.7, top: 66.2, width: 22.8, height: 10.0 },
        buildingBox: { x: 55.5, y: 74.8, width: 29.5, height: 19.5 },
        pathFromCenter: "M 50 53 Q 60 67 70 82",
        glowRgb: "37, 99, 235",
      },
    ],
  },

  "better-control-of-business": {
    slug: "better-control-of-business",
    headerIcon: "control",
    title: "I want better control of my business",
    subtitleLines: ["I want visibility and confidence in decision-making."],
    imageSrc: "/images/sd-control-hd.webp?v=3",
    imageAlt: "Business Control & Visibility — Interactive 3D Command Campus",
    centerLabel: "Business Control & Visibility",
    centerPoint: { x: 50, y: 52 },
    centerGlowRgb: "56, 189, 248",
    multiSelect: true,
    heroTopPct: 7.2,
    heroMaxWidthCqw: 48,
    options: [
      {
        id: "consolidated-view",
        labelLines: [
          "Get a consolidated",
          "view of business",
          "performance",
        ],
        fullLabel: "Get a consolidated view of business performance",
        badgeTone: "blue",
        icon: "binoculars",
        description:
          "Unify siloed department reports into one real-time executive command view across revenue, operations, and margins.",
        deliverables: [
          "Single-Pane Executive Dashboard",
          "Cross-System Data Consolidation",
          "Automated Daily & Weekly Briefs",
        ],
        pillBox: { left: 18.1, top: 18.7, width: 19.1, height: 10.6 },
        buildingBox: { x: 19.0, y: 28.8, width: 18.5, height: 12.2 },
        pathFromCenter: "M 50 52 Q 39 43 28 34",
        glowRgb: "14, 165, 233",
      },
      {
        id: "targets-actuals",
        labelLines: ["Track targets", "against actuals"],
        fullLabel: "Track targets against actuals",
        badgeTone: "purple",
        icon: "target",
        description:
          "Monitor plan-vs-actual variance continuously with proactive threshold alerts before quarters slip off track.",
        deliverables: [
          "OKR & Budget Variance Trackers",
          "Rolling Forecast Comparisons",
          "Variance Alert Threshold Rules",
        ],
        pillBox: { left: 42.4, top: 14.5, width: 18.0, height: 9.6 },
        buildingBox: { x: 42.0, y: 23.8, width: 17.0, height: 12.0 },
        pathFromCenter: "M 50 52 Q 50 40 50 29",
        glowRgb: "168, 85, 247",
      },
      {
        id: "sales-customers",
        labelLines: ["Monitor sales", "and customer", "performance"],
        fullLabel: "Monitor sales and customer performance",
        badgeTone: "green",
        icon: "users-group",
        description:
          "Track pipeline velocity, regional revenue, win rates, churn risk, and customer lifetime value in real time.",
        deliverables: [
          "Pipeline & Revenue Conversion BI",
          "Customer Retention & Churn Radar",
          "Sales Rep & Territory Scorecards",
        ],
        pillBox: { left: 65.5, top: 18.7, width: 18.4, height: 10.8 },
        buildingBox: { x: 63.0, y: 28.8, width: 18.5, height: 12.2 },
        pathFromCenter: "M 50 52 Q 61 43 72 34",
        glowRgb: "34, 197, 94",
      },
      {
        id: "operational-visibility",
        labelLines: ["Improve", "operational", "visibility"],
        fullLabel: "Improve operational visibility",
        badgeTone: "amber",
        icon: "gear",
        description:
          "Gain live line-of-sight across throughput, SLAs, fulfillment stages, and cross-functional bottlenecks.",
        deliverables: [
          "Live Operations Control Tower",
          "SLA & Throughput Telemetry",
          "Bottleneck Root-Cause Analytics",
        ],
        pillBox: { left: 4.3, top: 32.8, width: 16.2, height: 10.2 },
        buildingBox: { x: 3.5, y: 42.5, width: 20.0, height: 15.0 },
        pathFromCenter: "M 50 52 Q 32 50 15 49.5",
        glowRgb: "245, 158, 11",
      },
      {
        id: "informed-decisions",
        labelLines: ["Make faster,", "better-informed", "decisions"],
        fullLabel: "Make faster, better-informed decisions",
        badgeTone: "teal",
        icon: "knight",
        description:
          "Turn raw operational data into scenario modeling, AI-assisted recommendations, and decision-ready executive insights.",
        deliverables: [
          "What-If Scenario Modeling",
          "AI Executive Insight Summaries",
          "Decision-Support KPI Drilldowns",
        ],
        pillBox: { left: 80.7, top: 34.3, width: 18.3, height: 11.0 },
        buildingBox: { x: 76.0, y: 44.5, width: 20.0, height: 14.0 },
        pathFromCenter: "M 50 52 Q 68 50 85 50",
        glowRgb: "20, 184, 166",
      },
      {
        id: "costs-cashflow",
        labelLines: ["Monitor costs,", "cash flow and", "collections"],
        fullLabel: "Monitor costs, cash flow and collections",
        badgeTone: "cyan",
        icon: "coins",
        description:
          "Maintain tight financial control with real-time burn tracking, margin leakage detection, and receivables aging alerts.",
        deliverables: [
          "Cash Flow & Working Capital Views",
          "AR/AP Aging & Collection Alerts",
          "Cost Center & Margin Analytics",
        ],
        pillBox: { left: 4.3, top: 55.1, width: 17.6, height: 10.8 },
        buildingBox: { x: 4.5, y: 65.0, width: 21.5, height: 14.5 },
        pathFromCenter: "M 50 52 Q 32 61 16 70",
        glowRgb: "16, 185, 129",
      },
      {
        id: "team-performance",
        labelLines: ["Track employee", "and team", "performance"],
        fullLabel: "Track employee and team performance",
        badgeTone: "blue",
        icon: "team",
        description:
          "Align teams with transparent workload balance, delivery cadence, utilization metrics, and outcome-driven goals.",
        deliverables: [
          "Utilization & Capacity Dashboards",
          "Goal Attainment & Delivery KPIs",
          "Manager Self-Service Reports",
        ],
        pillBox: { left: 78.5, top: 55.7, width: 18.8, height: 10.6 },
        buildingBox: { x: 74.0, y: 65.5, width: 20.0, height: 14.0 },
        pathFromCenter: "M 50 52 Q 67 61 84 70.5",
        glowRgb: "59, 130, 246",
      },
      {
        id: "inventory-distribution",
        labelLines: ["Monitor", "inventory and", "distribution"],
        fullLabel: "Monitor inventory and distribution",
        badgeTone: "violet",
        icon: "inventory",
        description:
          "Prevent stockouts and dead inventory with live warehouse telemetry, reorder triggers, and dispatch tracking.",
        deliverables: [
          "Multi-Location Stock Visibility",
          "Demand & Reorder Intelligence",
          "Dispatch & Last-Mile Tracking",
        ],
        pillBox: { left: 22.5, top: 71.7, width: 18.5, height: 10.6 },
        buildingBox: { x: 22.0, y: 81.5, width: 22.5, height: 13.5 },
        pathFromCenter: "M 50 52 Q 41 68 33 85",
        glowRgb: "124, 58, 237",
      },
      {
        id: "delays-exceptions",
        labelLines: ["Identify delays,", "exceptions and", "emerging issues"],
        fullLabel: "Identify delays, exceptions and emerging issues",
        badgeTone: "red",
        icon: "warning",
        description:
          "Catch anomalies before they become escalations with real-time exception routing, SLA alerts, and early-warning signals.",
        deliverables: [
          "Automated Anomaly Detection",
          "Real-Time Exception Escalation Rules",
          "Risk & Incident Health Boards",
        ],
        pillBox: { left: 58.3, top: 71.7, width: 19.4, height: 10.6 },
        buildingBox: { x: 55.5, y: 81.5, width: 23.5, height: 13.5 },
        pathFromCenter: "M 50 52 Q 59 68 67 85",
        glowRgb: "239, 68, 68",
      },
    ],
  },

  "too-much-time-wasted": {
    slug: "too-much-time-wasted",
    headerIcon: "timer",
    title: "Too much time is being wasted",
    subtitleLines: ["I want work to happen faster and more efficiently."],
    imageSrc: "/images/sd-efficiency-hd.webp?v=3",
    imageAlt: "Work Faster & More Efficiently — Interactive 3D Automation Campus",
    centerLabel: "Work Faster & More Efficiently",
    centerPoint: { x: 50, y: 52 },
    centerGlowRgb: "251, 191, 36",
    multiSelect: true,
    heroTopPct: 7.4,
    heroMaxWidthCqw: 46,
    options: [
      {
        id: "automate-routine",
        labelLines: ["Automate routine", "business processes"],
        fullLabel: "Automate routine business processes",
        badgeTone: "blue",
        icon: "gear",
        description:
          "Replace manual handoffs and recurring checklists with reliable end-to-end automated workflows and event triggers.",
        deliverables: [
          "Workflow Mapping & Automation ROI",
          "Event-Driven Orchestration Pipelines",
          "Audit-Ready Execution Monitoring",
        ],
        pillBox: { left: 20.8, top: 19.9, width: 20.4, height: 10.0 },
        buildingBox: { x: 20.0, y: 29.5, width: 22.0, height: 14.5 },
        pathFromCenter: "M 50 52 Q 40 43 31 36.5",
        glowRgb: "37, 99, 235",
      },
      {
        id: "reduce-paperwork",
        labelLines: ["Reduce paperwork", "and document", "processing"],
        fullLabel: "Reduce paperwork and document processing",
        badgeTone: "violet",
        icon: "docs",
        description:
          "Automate extraction, validation, and routing for invoices, POs, contracts, and compliance forms using intelligent OCR/AI.",
        deliverables: [
          "AI Document Extraction & Parsing",
          "Automated Form-to-ERP Ingestion",
          "Smart Archiving & Compliance Search",
        ],
        pillBox: { left: 50.3, top: 16.9, width: 20.0, height: 10.4 },
        buildingBox: { x: 48.0, y: 27.0, width: 22.5, height: 14.5 },
        pathFromCenter: "M 50 52 Q 55 43 59 34",
        glowRgb: "124, 58, 237",
      },
      {
        id: "speed-approvals",
        labelLines: ["Speed up", "approvals", "and decisions"],
        fullLabel: "Speed up approvals and decisions",
        badgeTone: "green",
        icon: "speed-check",
        description:
          "Eliminate inbox bottlenecks with smart routing rules, SLA reminders, mobile one-tap approvals, and full audit trails.",
        deliverables: [
          "Smart Multi-Tier Approval Routing",
          "Slack / Teams / Mobile One-Tap Flows",
          "Auto-Escalation & SLA Tracking",
        ],
        pillBox: { left: 74.7, top: 24.3, width: 17.8, height: 10.6 },
        buildingBox: { x: 70.5, y: 34.5, width: 22.0, height: 14.5 },
        pathFromCenter: "M 50 52 Q 66 47 81 41.5",
        glowRgb: "34, 197, 94",
      },
      {
        id: "manual-work",
        labelLines: ["Reduce manual", "and repetitive", "work"],
        fullLabel: "Reduce manual and repetitive work",
        badgeTone: "purple",
        icon: "robot",
        description:
          "Deploy practical AI assistants and task bots that absorb repetitive back-office tasks so teams focus on high-value work.",
        deliverables: [
          "AI Co-Pilot & Task Agent Deployment",
          "RPA Bot Engineering & Orchestration",
          "Human-in-the-Loop Exception Review",
        ],
        pillBox: { left: 5.7, top: 36.1, width: 18.2, height: 10.6 },
        buildingBox: { x: 3.5, y: 46.2, width: 24.0, height: 16.5 },
        pathFromCenter: "M 50 52 Q 33 53 16 54.5",
        glowRgb: "147, 51, 234",
      },
      {
        id: "connect-systems",
        labelLines: ["Connect", "disconnected", "systems"],
        fullLabel: "Connect disconnected systems",
        badgeTone: "cyan",
        icon: "link",
        description:
          "Bridge ERP, CRM, billing, warehouse, and support platforms with secure real-time APIs and automated data sync.",
        deliverables: [
          "API Integration & Middleware Layer",
          "Real-Time ERP / CRM Bi-Directional Sync",
          "Webhook & Failure Retry Resilience",
        ],
        pillBox: { left: 80.5, top: 46.3, width: 17.6, height: 10.8 },
        buildingBox: { x: 73.5, y: 56.5, width: 23.0, height: 16.0 },
        pathFromCenter: "M 50 52 Q 67 56 85 62.5",
        glowRgb: "14, 165, 233",
      },
      {
        id: "duplicate-entry",
        labelLines: ["Eliminate", "duplicate", "data entry"],
        fullLabel: "Eliminate duplicate data entry",
        badgeTone: "blue",
        icon: "database",
        description:
          "Establish a clean single source of truth where data is captured once and synced reliably everywhere it belongs.",
        deliverables: [
          "Master Data Deduplication & Sync",
          "Single-Entry Capture Portals",
          "Automated Validation Constraints",
        ],
        pillBox: { left: 8.7, top: 59.7, width: 16.6, height: 10.4 },
        buildingBox: { x: 4.5, y: 69.5, width: 24.5, height: 18.0 },
        pathFromCenter: "M 50 52 Q 34 65 18 77",
        glowRgb: "2, 132, 199",
      },
      {
        id: "reduce-errors",
        labelLines: ["Reduce", "errors and", "rework"],
        fullLabel: "Reduce errors and rework",
        badgeTone: "violet",
        icon: "crosshair",
        description:
          "Prevent costly mistakes upstream with automated validation rules, anomaly checks, and standardized execution templates.",
        deliverables: [
          "Automated QA & Data Validation Gates",
          "Standardized Digital SOP Workflows",
          "Defect & Rework Tracking Analytics",
        ],
        pillBox: { left: 32.0, top: 67.1, width: 16.5, height: 10.6 },
        buildingBox: { x: 27.5, y: 77.2, width: 22.5, height: 16.5 },
        pathFromCenter: "M 50 52 Q 44 68 39 84.5",
        glowRgb: "124, 58, 237",
      },
      {
        id: "employee-productivity",
        labelLines: ["Improve", "employee", "productivity"],
        fullLabel: "Improve employee productivity",
        badgeTone: "teal",
        icon: "productivity",
        description:
          "Equip teams with fast self-service portals, unified workspaces, and AI copilots that cut cycle times dramatically.",
        deliverables: [
          "Unified Employee Self-Service Hub",
          "Internal Knowledge Copilot & Search",
          "Cycle-Time & Productivity Telemetry",
        ],
        pillBox: { left: 60.3, top: 65.7, width: 17.0, height: 10.4 },
        buildingBox: { x: 55.5, y: 75.5, width: 24.5, height: 18.5 },
        pathFromCenter: "M 50 52 Q 59 68 68 84.5",
        glowRgb: "20, 184, 166",
      },
    ],
  },

  "grow-my-business": {
    slug: "grow-my-business",
    headerIcon: "control",
    title: "I want to grow my business",
    subtitleLines: [
      "Select the business outcomes that matter to you.",
      "You can choose multiple.",
    ],
    imageSrc: "/images/sd-grow-hd.webp?v=3",
    imageAlt: "Grow My Business — Interactive 3D Growth Campus",
    centerLabel: "Grow My Business",
    centerPoint: { x: 50, y: 50 },
    centerGlowRgb: "251, 191, 36",
    multiSelect: true,
    heroTopPct: 7.4,
    heroMaxWidthCqw: 40,
    options: [
      {
        id: "increase-sales-revenue",
        labelLines: ["Increase", "sales and revenue"],
        fullLabel: "Increase sales and revenue",
        badgeTone: "amber",
        icon: "coins",
        description:
          "Unlock higher revenue velocity with conversion-engineered digital channels, dynamic pricing, and smart upsell flows.",
        deliverables: [
          "Revenue Funnel Optimization",
          "Dynamic Pricing & Offer Engines",
          "Sales Analytics & Forecasting BI",
        ],
        pillBox: { left: 42.1, top: 14.0, width: 20.1, height: 9.8 },
        buildingBox: { x: 41.0, y: 23.8, width: 19.5, height: 14.5 },
        pathFromCenter: "M 50 50 Q 50 40 50.5 31",
        glowRgb: "245, 158, 11",
      },
      {
        id: "acquire-customers",
        labelLines: ["Acquire", "more customers"],
        fullLabel: "Acquire more customers",
        badgeTone: "purple",
        icon: "users-group",
        description:
          "Build high-performing acquisition engines combining modern digital storefronts, attribution analytics, and automated outreach.",
        deliverables: [
          "High-Converting Digital Storefronts",
          "Multi-Channel Attribution & Tracking",
          "Automated Lead Capture Pipelines",
        ],
        pillBox: { left: 18.4, top: 22.5, width: 18.8, height: 9.8 },
        buildingBox: { x: 18.5, y: 32.0, width: 20.0, height: 13.5 },
        pathFromCenter: "M 50 50 Q 39 44 28.5 38.5",
        glowRgb: "139, 92, 246",
      },
      {
        id: "expand-new-markets",
        labelLines: ["Expand into", "new markets"],
        fullLabel: "Expand into new markets",
        badgeTone: "blue",
        icon: "globe",
        description:
          "Scale effortlessly across regions and segments with localized platforms, multi-currency commerce, and market intelligence.",
        deliverables: [
          "Multi-Region & Localized Platforms",
          "Market Readiness & Demand Analytics",
          "Scalable Cloud Expansion Blueprint",
        ],
        pillBox: { left: 69.3, top: 21.3, width: 18.9, height: 9.8 },
        buildingBox: { x: 65.5, y: 30.8, width: 19.5, height: 13.5 },
        pathFromCenter: "M 50 50 Q 61 43 75 37.5",
        glowRgb: "37, 99, 235",
      },
      {
        id: "lead-conversion",
        labelLines: ["Improve", "lead conversion"],
        fullLabel: "Improve lead conversion",
        badgeTone: "amber",
        icon: "funnel",
        description:
          "Turn more prospects into customers using intelligent lead scoring, personalized landing flows, and automated follow-ups.",
        deliverables: [
          "AI Lead Scoring & Routing",
          "Personalized Conversion Journeys",
          "CRM Funnel Velocity Automation",
        ],
        pillBox: { left: 4.5, top: 36.2, width: 18.0, height: 10.0 },
        buildingBox: { x: 3.5, y: 46.0, width: 23.0, height: 15.0 },
        pathFromCenter: "M 50 50 Q 32 51 15 53",
        glowRgb: "217, 119, 6",
      },
      {
        id: "distribution-channel-reach",
        labelLines: ["Grow distribution", "and channel reach"],
        fullLabel: "Grow distribution and channel reach",
        badgeTone: "orange",
        icon: "inventory",
        description:
          "Expand partner networks, distributor portals, and omnichannel fulfillment so products reach buyers faster everywhere.",
        deliverables: [
          "B2B Dealer & Partner Portals",
          "Omnichannel Order Orchestration",
          "Distribution Network Visibility",
        ],
        pillBox: { left: 80.5, top: 38.2, width: 19.1, height: 10.0 },
        buildingBox: { x: 75.5, y: 48.0, width: 21.0, height: 15.0 },
        pathFromCenter: "M 50 50 Q 68 51 86 55",
        glowRgb: "249, 115, 22",
      },
      {
        id: "retain-engage-customers",
        labelLines: ["Retain and engage", "existing customers"],
        fullLabel: "Retain and engage existing customers",
        badgeTone: "teal",
        icon: "target",
        description:
          "Boost repeat business and loyalty with proactive engagement triggers, personalized lifecycle journeys, and churn prevention.",
        deliverables: [
          "Loyalty & Retention Portals",
          "Predictive Churn Risk Scoring",
          "Automated Lifecycle Messaging",
        ],
        pillBox: { left: 9.8, top: 58.9, width: 22.0, height: 9.8 },
        buildingBox: { x: 8.5, y: 68.5, width: 25.0, height: 16.5 },
        pathFromCenter: "M 50 50 Q 34 62 21 76",
        glowRgb: "20, 184, 166",
      },
      {
        id: "new-revenue-opportunities",
        labelLines: ["Identify new", "revenue opportunities"],
        fullLabel: "Identify new revenue opportunities",
        badgeTone: "violet",
        icon: "lightbulb",
        description:
          "Uncover adjacent products, subscription models, and underserved niches through data discovery and rapid concept testing.",
        deliverables: [
          "Cross-Sell & Upsell Opportunity Mining",
          "Digital Product Innovation Sprints",
          "Monetization & Pricing Experiments",
        ],
        pillBox: { left: 40.2, top: 62.4, width: 22.8, height: 10.2 },
        buildingBox: { x: 37.5, y: 72.5, width: 26.0, height: 17.5 },
        pathFromCenter: "M 50 50 Q 50 66 50.5 81",
        glowRgb: "124, 58, 237",
      },
      {
        id: "customer-experience",
        labelLines: ["Improve", "customer experience"],
        fullLabel: "Improve customer experience",
        badgeTone: "blue",
        icon: "headset",
        description:
          "Delight buyers at every touchpoint with frictionless self-service, instant AI-assisted support, and unified service views.",
        deliverables: [
          "Modern Customer Self-Service Portals",
          "AI Support Copilots & Instant Triage",
          "Omnichannel Experience Analytics",
        ],
        pillBox: { left: 73.7, top: 60.0, width: 22.5, height: 10.2 },
        buildingBox: { x: 68.5, y: 70.0, width: 23.0, height: 16.0 },
        pathFromCenter: "M 50 50 Q 65 63 80 77",
        glowRgb: "37, 99, 235",
      },
    ],
  },

  "help-figuring-things-out": {
    slug: "help-figuring-things-out",
    headerIcon: "compass",
    title: "I need help figuring things out",
    subtitleLines: [
      "I need guidance to identify the right direction for my business.",
    ],
    imageSrc: "/images/sd-clarity-hd.webp?v=3",
    imageAlt: "Find the Right Direction — Interactive 3D Strategy Campus",
    centerLabel: "Find the Right Direction",
    centerPoint: { x: 50, y: 51 },
    centerGlowRgb: "251, 191, 36",
    multiSelect: true,
    heroTopPct: 5.0,
    heroMaxWidthCqw: 45,
    options: [
      {
        id: "ai-value-discovery",
        labelLines: [
          "Discover where",
          "AI can create value",
          "for my business",
        ],
        fullLabel: "Discover where AI can create value for my business",
        badgeTone: "purple",
        icon: "ai-chip",
        description:
          "Identify high-ROI, practical AI opportunities tailored to your workflows, customer journeys, and data assets.",
        deliverables: [
          "AI Opportunity & ROI Matrix",
          "Data Readiness Assessment",
          "Prioritized Pilot Blueprint",
        ],
        pillBox: { left: 20.4, top: 20.1, width: 22.7, height: 11.1 },
        buildingBox: { x: 18.8, y: 31.2, width: 23.6, height: 16.8 },
        pathFromCenter: "M 50 51 Q 40 44 30.6 39.5",
        glowRgb: "139, 92, 246",
      },
      {
        id: "right-technologies",
        labelLines: [
          "Understand which",
          "technologies and",
          "solutions are right for me",
        ],
        fullLabel:
          "Understand which technologies and solutions are right for me",
        badgeTone: "pink",
        icon: "layers",
        description:
          "Cut through vendor noise with objective build-vs-buy evaluations, stack recommendations, and total cost clarity.",
        deliverables: [
          "Unbiased Tech Stack Recommendation",
          "Build vs. Buy Decision Framework",
          "Vendor & Platform Shortlist",
        ],
        pillBox: { left: 57.7, top: 20.1, width: 24.0, height: 11.1 },
        buildingBox: { x: 55.5, y: 31.2, width: 24.5, height: 16.8 },
        pathFromCenter: "M 50 51 Q 60 44 68 39.5",
        glowRgb: "236, 72, 153",
      },
      {
        id: "digital-transformation",
        labelLines: [
          "Identify opportunities",
          "for digital",
          "transformation",
        ],
        fullLabel: "Identify opportunities for digital transformation",
        badgeTone: "green",
        icon: "trend-up",
        description:
          "Uncover legacy friction points and modernize core processes to boost agility, customer speed, and competitiveness.",
        deliverables: [
          "Digital Maturity Assessment",
          "Quick-Win Modernization Backlog",
          "Change Readiness Plan",
        ],
        pillBox: { left: 3.6, top: 40.7, width: 23.5, height: 11.1 },
        buildingBox: { x: 3.0, y: 51.6, width: 26.5, height: 18.2 },
        pathFromCenter: "M 50 51 Q 33 54 17 59.5",
        glowRgb: "34, 197, 94",
      },
      {
        id: "transformation-roadmap",
        labelLines: [
          "Develop a business",
          "and technology",
          "transformation roadmap",
        ],
        fullLabel: "Develop a business and technology transformation roadmap",
        badgeTone: "blue",
        icon: "route",
        description:
          "Turn strategic goals into a clear phased execution plan with milestones, owners, dependencies, and measurable KPIs.",
        deliverables: [
          "12–24 Month Phased Roadmap",
          "Architecture & Integration Plan",
          "Executive Governance KPIs",
        ],
        pillBox: { left: 73.1, top: 40.7, width: 24.8, height: 11.1 },
        buildingBox: { x: 69.5, y: 51.6, width: 27.0, height: 18.2 },
        pathFromCenter: "M 50 51 Q 67 54 83 59.5",
        glowRgb: "37, 99, 235",
      },
      {
        id: "evaluate-existing-systems",
        labelLines: [
          "Evaluate whether my",
          "existing systems and",
          "applications meet my needs",
        ],
        fullLabel:
          "Evaluate whether my existing systems and applications meet my needs",
        badgeTone: "orange",
        icon: "monitor-check",
        description:
          "Audit your current software landscape for security, scalability, redundancy, integration gaps, and hidden licensing waste.",
        deliverables: [
          "Application Portfolio Audit",
          "Gap, Risk & Redundancy Report",
          "Upgrade vs. Replace Guidance",
        ],
        pillBox: { left: 13.9, top: 64.7, width: 26.9, height: 11.4 },
        buildingBox: { x: 13.5, y: 75.8, width: 30.0, height: 18.0 },
        pathFromCenter: "M 50 51 Q 39 67 28 82.5",
        glowRgb: "249, 115, 22",
      },
      {
        id: "prioritise-investments",
        labelLines: [
          "Assess and prioritise",
          "future technology",
          "investments",
        ],
        fullLabel: "Assess and prioritise future technology investments",
        badgeTone: "blue",
        icon: "coins",
        description:
          "Sequence budgets where they deliver maximum business impact with risk-adjusted ROI models and investment phasing.",
        deliverables: [
          "CapEx / OpEx Value Prioritization",
          "ROI & Payback Scenario Model",
          "Executive Budget Allocation Plan",
        ],
        pillBox: { left: 61.7, top: 64.7, width: 24.6, height: 11.4 },
        buildingBox: { x: 56.5, y: 75.8, width: 29.5, height: 18.0 },
        pathFromCenter: "M 50 51 Q 61 67 71.5 82.5",
        glowRgb: "37, 99, 235",
      },
    ],
  },

  "something-isnt-working": {
    slug: "something-isnt-working",
    headerIcon: "alert-gear",
    title: "Something isn't working",
    subtitleLines: [
      "I know something is wrong, but need help identifying",
      "what needs to change.",
    ],
    imageSrc: "/images/sd-fix-hd.webp?v=3",
    imageAlt: "Something Isn't Working — Interactive 3D Diagnostics Campus",
    centerLabel: "Something isn't working",
    centerPoint: { x: 50, y: 50 },
    centerGlowRgb: "249, 115, 22",
    multiSelect: true,
    heroTopPct: 5.0,
    heroMaxWidthCqw: 40,
    options: [
      {
        id: "holding-business-back",
        labelLines: [
          "Identify what's",
          "holding my business",
          "back",
        ],
        fullLabel: "Identify what's holding my business back",
        badgeTone: "amber",
        icon: "search",
        description:
          "Run a focused diagnostic across systems, workflows, and delivery bottlenecks to surface your highest-impact constraints.",
        deliverables: [
          "End-to-End Diagnostic Audit",
          "Constraint Impact Ranking",
          "Immediate Fix Action Plan",
        ],
        pillBox: { left: 21.0, top: 20.5, width: 21.4, height: 11.2 },
        buildingBox: { x: 18.8, y: 31.4, width: 23.5, height: 16.5 },
        pathFromCenter: "M 50 50 Q 40 43 30.8 39",
        glowRgb: "245, 158, 11",
      },
      {
        id: "operational-gaps",
        labelLines: [
          "Identify gaps in",
          "how my business",
          "operates",
        ],
        fullLabel: "Identify gaps in how my business operates",
        badgeTone: "purple",
        icon: "layers",
        description:
          "Pinpoint broken handoffs, manual shadow processes, and disconnected tooling slowing down day-to-day execution.",
        deliverables: [
          "Process Flow & Handoff Mapping",
          "Tooling & Control Gap Matrix",
          "Target Operating Model Design",
        ],
        pillBox: { left: 59.1, top: 20.5, width: 21.2, height: 11.2 },
        buildingBox: { x: 56.0, y: 31.4, width: 24.0, height: 16.5 },
        pathFromCenter: "M 50 50 Q 60 43 68 39",
        glowRgb: "139, 92, 246",
      },
      {
        id: "root-cause-problems",
        labelLines: [
          "Find the root cause",
          "of recurring",
          "problems",
        ],
        fullLabel: "Find the root cause of recurring problems",
        badgeTone: "red",
        icon: "target",
        description:
          "Stop firefighting symptoms by tracing recurring incidents, defects, and delays down to their architectural root cause.",
        deliverables: [
          "Root-Cause & Incident Analysis",
          "Reliability & Telemetry Hardening",
          "Preventive Remediation Plan",
        ],
        pillBox: { left: 4.5, top: 40.5, width: 21.4, height: 11.2 },
        buildingBox: { x: 3.0, y: 51.4, width: 28.0, height: 18.2 },
        pathFromCenter: "M 50 50 Q 33 54 17 59.5",
        glowRgb: "239, 68, 68",
      },
      {
        id: "customer-satisfaction",
        labelLines: [
          "Discover what's",
          "affecting customer",
          "satisfaction",
        ],
        fullLabel: "Discover what's affecting customer satisfaction",
        badgeTone: "orange",
        icon: "users-star",
        description:
          "Diagnose service friction, drop-off points, and slow response cycles eroding CSAT, NPS, and repeat retention.",
        deliverables: [
          "Customer Journey Friction Audit",
          "Support & SLA Bottleneck Analysis",
          "Experience Recovery Sprint Plan",
        ],
        pillBox: { left: 75.1, top: 40.5, width: 21.8, height: 11.2 },
        buildingBox: { x: 70.0, y: 51.4, width: 27.0, height: 18.0 },
        pathFromCenter: "M 50 50 Q 67 54 83.5 59.5",
        glowRgb: "249, 115, 22",
      },
      {
        id: "expected-results",
        labelLines: [
          "Understand why",
          "expected results",
          "aren't being achieved",
        ],
        fullLabel: "Understand why expected results aren't being achieved",
        badgeTone: "rose",
        icon: "bar-x",
        description:
          "Bridge the gap between strategy and execution by identifying misaligned KPIs, data blind spots, and adoption blockers.",
        deliverables: [
          "Performance Variance Deep Dive",
          "Adoption & Execution Audit",
          "Corrective KPI Governance Plan",
        ],
        pillBox: { left: 16.0, top: 64.7, width: 24.0, height: 11.5 },
        buildingBox: { x: 14.0, y: 75.8, width: 30.0, height: 18.0 },
        pathFromCenter: "M 50 50 Q 39 67 28 82.5",
        glowRgb: "244, 63, 94",
      },
      {
        id: "improve-performance",
        labelLines: [
          "Find opportunities",
          "to improve",
          "business performance",
        ],
        fullLabel: "Find opportunities to improve business performance",
        badgeTone: "rose",
        icon: "trend-up",
        description:
          "Convert diagnostic findings into a prioritized turnaround roadmap combining automation, refactoring, and analytics.",
        deliverables: [
          "Performance Turnaround Roadmap",
          "Cost & Efficiency Optimization Plan",
          "Measurable 90-Day Impact Targets",
        ],
        pillBox: { left: 60.8, top: 64.7, width: 24.4, height: 11.5 },
        buildingBox: { x: 56.5, y: 75.8, width: 29.0, height: 18.0 },
        pathFromCenter: "M 50 50 Q 61 67 71.5 82.5",
        glowRgb: "244, 63, 94",
      },
    ],
  },
};
