export type IslandIconType =
  | "lightbulb"
  | "growth"
  | "gear"
  | "sliders"
  | "wrench"
  | "compass"
  | "hub";

export type IslandAccentTone = "amber" | "teal";

export interface IslandZone {
  id: string;
  slug: string;
  titleLines: string[];
  fullTitle: string;
  buildingName: string;
  shortTag: string;
  summary: string;
  accentTone: IslandAccentTone;
  iconType: IslandIconType;
  /** Percentage coordinates relative to the 16:9 scene stage */
  pillPosition: {
    x: number;
    y: number;
  };
  /** Clickable building hitbox overlay in percentages of the 16:9 scene stage */
  buildingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
    borderRadius?: string;
  };
  /** Glowing beacon coordinate directly on the 3D building */
  beaconPoint: {
    x: number;
    y: number;
  };
  /** Transform origin for the camera focus zoom animation */
  zoomOrigin: string;
  /** SVG cubic bezier path from the central SD Explore roundabout (50, 54) in 0-100 viewBox space */
  pathFromCenter: string;
  /** Placeholder destination cues for the upcoming per-island screens */
  focusAreas: string[];
}

export const ISLAND_ZONES: IslandZone[] = [
  {
    id: "idea",
    slug: "i-have-an-idea",
    titleLines: ["I have an idea"],
    fullTitle: "I have an idea",
    buildingName: "Innovation & Incubation Lab",
    shortTag: "Product Discovery & MVP",
    summary:
      "Turn raw concepts into validated prototypes, modern architectures, and market-ready digital products.",
    accentTone: "amber",
    iconType: "lightbulb",
    pillPosition: { x: 26.2, y: 36.2 },
    buildingBox: {
      x: 12.5,
      y: 34.0,
      width: 24.5,
      height: 22.5,
      borderRadius: "42% 38% 36% 42%",
    },
    beaconPoint: { x: 29.0, y: 46.0 },
    zoomOrigin: "26% 44%",
    pathFromCenter: "M 50 54 Q 40 48 29 46",
    focusAreas: [
      "Concept Validation & Rapid Prototyping",
      "AI & Cloud Product Architecture",
      "Custom Web & Mobile MVP Engineering",
    ],
  },
  {
    id: "grow",
    slug: "grow-my-business",
    titleLines: ["I want to grow", "my business"],
    fullTitle: "I want to grow my business",
    buildingName: "Scale & Growth Tower",
    shortTag: "Revenue & Digital Scale",
    summary:
      "Unlock scalable customer experiences, data-driven growth engines, and enterprise-grade digital platforms.",
    accentTone: "teal",
    iconType: "growth",
    pillPosition: { x: 63.2, y: 24.5 },
    buildingBox: {
      x: 41.0,
      y: 17.5,
      width: 22.0,
      height: 28.5,
      borderRadius: "28% 28% 22% 22%",
    },
    beaconPoint: { x: 52.0, y: 33.5 },
    zoomOrigin: "52% 31%",
    pathFromCenter: "M 50 54 Q 51 43 52 33.5",
    focusAreas: [
      "Customer Acquisition & Conversion Platforms",
      "Scalable Cloud Infrastructure",
      "AI-Powered Personalization & Analytics",
    ],
  },
  {
    id: "efficiency",
    slug: "too-much-time-wasted",
    titleLines: ["Too much time", "is being wasted"],
    fullTitle: "Too much time is being wasted",
    buildingName: "Automation & Operations Hub",
    shortTag: "Workflow Automation",
    summary:
      "Eliminate manual bottlenecks with intelligent process automation, robotics integration, and connected workflows.",
    accentTone: "amber",
    iconType: "gear",
    pillPosition: { x: 86.2, y: 38.0 },
    buildingBox: {
      x: 66.5,
      y: 37.0,
      width: 28.0,
      height: 22.5,
      borderRadius: "20% 24% 24% 20%",
    },
    beaconPoint: { x: 78.5, y: 47.5 },
    zoomOrigin: "80% 47%",
    pathFromCenter: "M 50 54 Q 65 51 78.5 47.5",
    focusAreas: [
      "Intelligent Workflow & RPA Automation",
      "Supply Chain & Logistics Orchestration",
      "AI Agents & Document Processing",
    ],
  },
  {
    id: "control",
    slug: "better-control-of-business",
    titleLines: ["I want better", "control of my business"],
    fullTitle: "I want better control of my business",
    buildingName: "Command & Intelligence Center",
    shortTag: "Visibility & Governance",
    summary:
      "Gain real-time operational clarity with unified executive dashboards, predictive telemetry, and live KPI control.",
    accentTone: "teal",
    iconType: "sliders",
    pillPosition: { x: 13.5, y: 63.5 },
    buildingBox: {
      x: 10.0,
      y: 57.5,
      width: 23.0,
      height: 27.5,
      borderRadius: "46%",
    },
    beaconPoint: { x: 22.0, y: 71.0 },
    zoomOrigin: "21% 70%",
    pathFromCenter: "M 50 54 Q 35 61 22 71",
    focusAreas: [
      "Unified Executive & Operations Dashboards",
      "Real-Time Data Pipelines & BI",
      "Governance, Security & Compliance Controls",
    ],
  },
  {
    id: "fix",
    slug: "something-isnt-working",
    titleLines: ["Something isn't", "working"],
    fullTitle: "Something isn't working",
    buildingName: "Diagnostics & Modernization Bay",
    shortTag: "System Recovery & Refactor",
    summary:
      "Diagnose bottlenecks, modernize legacy systems, resolve reliability incidents, and restore peak engineering velocity.",
    accentTone: "amber",
    iconType: "wrench",
    pillPosition: { x: 50.0, y: 76.5 },
    buildingBox: {
      x: 35.0,
      y: 68.5,
      width: 30.0,
      height: 24.5,
      borderRadius: "22%",
    },
    beaconPoint: { x: 50.0, y: 81.5 },
    zoomOrigin: "50% 80%",
    pathFromCenter: "M 50 54 Q 50 68 50 81.5",
    focusAreas: [
      "Legacy Modernization & Cloud Migration",
      "Performance Tuning & Reliability Audits",
      "Architecture Rescue & Technical Debt Reduction",
    ],
  },
  {
    id: "clarity",
    slug: "help-figuring-things-out",
    titleLines: ["I need help", "figuring things out"],
    fullTitle: "I need help figuring things out",
    buildingName: "Advisory Observatory & Library",
    shortTag: "Strategy & Roadmapping",
    summary:
      "Chart your technology roadmap with senior strategists, architecture assessments, and clear actionable guidance.",
    accentTone: "amber",
    iconType: "compass",
    pillPosition: { x: 87.8, y: 67.5 },
    buildingBox: {
      x: 67.5,
      y: 56.5,
      width: 22.5,
      height: 27.5,
      borderRadius: "48%",
    },
    beaconPoint: { x: 77.5, y: 70.0 },
    zoomOrigin: "78% 70%",
    pathFromCenter: "M 50 54 Q 65 61 77.5 70",
    focusAreas: [
      "Technology Strategy & Digital Roadmaps",
      "Build vs. Buy & Vendor Evaluation",
      "AI Readiness & Feasibility Workshops",
    ],
  },
];

export const CENTER_HUB: IslandZone = {
  id: "sd-explore",
  slug: "sd-explore-hub",
  titleLines: ["SD Explore"],
  fullTitle: "SD Explore Central Hub",
  buildingName: "Sentient Digital Central Plaza",
  shortTag: "Explore All Pathways",
  summary:
    "Your starting point to navigate Sentient Digital's interactive ecosystem of technology solutions and business outcomes.",
  accentTone: "teal",
  iconType: "hub",
  pillPosition: { x: 50, y: 54 },
  buildingBox: {
    x: 41.5,
    y: 44.5,
    width: 17.0,
    height: 18.5,
    borderRadius: "50%",
  },
  beaconPoint: { x: 50, y: 54 },
  zoomOrigin: "50% 54%",
  pathFromCenter: "",
  focusAreas: [
    "6 Tailored Business Outcome Pathways",
    "End-to-End Advisory, Engineering & AI",
    "Interactive Campus Navigation",
  ],
};

export function getIslandBySlug(slug: string): IslandZone | undefined {
  if (slug === CENTER_HUB.slug) return CENTER_HUB;
  return ISLAND_ZONES.find((island) => island.slug === slug);
}
