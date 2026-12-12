export interface NavDropdownItem {
  title: string;
  description: string;
  href: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  active?: boolean;
  dropdown?: NavDropdownItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "explore",
    label: "Explore",
    href: "/",
    active: true,
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "#solutions",
    dropdown: [
      {
        title: "I have an idea",
        description: "Turn concepts into validated digital products & MVPs",
        href: "/explore/i-have-an-idea",
      },
      {
        title: "I want to grow my business",
        description: "Scale revenue with modern platforms & AI insights",
        href: "/explore/grow-my-business",
      },
      {
        title: "Too much time is being wasted",
        description: "Automate repetitive operations & manual workflows",
        href: "/explore/too-much-time-wasted",
      },
      {
        title: "I want better control of my business",
        description: "Real-time visibility, KPIs & intelligent governance",
        href: "/explore/better-control-of-business",
      },
      {
        title: "Something isn't working",
        description: "Modernize legacy bottlenecks & fix critical issues",
        href: "/explore/something-isnt-working",
      },
      {
        title: "I need help figuring things out",
        description: "Strategic technology advisory & clear roadmaps",
        href: "/explore/help-figuring-things-out",
      },
    ],
  },
  {
    id: "services",
    label: "Services & Capabilities",
    href: "#services",
    dropdown: [
      {
        title: "Product & Software Engineering",
        description: "Full-stack web, mobile, and cloud-native applications",
        href: "/explore/i-have-an-idea",
      },
      {
        title: "AI & Intelligent Automation",
        description: "Applied AI agents, workflow automation & data pipelines",
        href: "/explore/too-much-time-wasted",
      },
      {
        title: "Data, Analytics & Dashboards",
        description: "Unified executive intelligence and real-time telemetry",
        href: "/explore/better-control-of-business",
      },
      {
        title: "Architecture & Modernization",
        description: "System rescues, cloud migration & advisory roadmaps",
        href: "/explore/something-isnt-working",
      },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    href: "/explore/sd-explore-hub",
  },
  {
    id: "about",
    label: "About",
    href: "/explore/sd-explore-hub",
  },
];
