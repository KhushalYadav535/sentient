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
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    dropdown: [
      {
        title: "Customer Engagement & Experience Solutions",
        description:
          "AI customer support, voice assistants, WhatsApp & omnichannel automation",
        href: "/solutions#customer-engagement",
      },
      {
        title: "Growth & Revenue Solutions",
        description:
          "AI lead capture, qualification, sales assistants & retention campaigns",
        href: "/solutions#growth-revenue",
      },
      {
        title: "Document & Data Automation",
        description:
          "Intelligent document processing, OCR extraction, KYC & digitisation",
        href: "/solutions#document-data",
      },
      {
        title: "Finance & Accounting Solutions",
        description:
          "AP/AR automation, invoicing, bank reconciliation & financial MIS",
        href: "/solutions#finance-accounting",
      },
      {
        title: "Collections & Recovery Automation",
        description:
          "AI voice & WhatsApp collection assistants, promise-to-pay & follow-ups",
        href: "/solutions#collections-recovery",
      },
      {
        title: "Knowledge & Business Insight Solution",
        description:
          "Enterprise AI knowledge assistants, RAG search, MIS & decision dashboards",
        href: "/solutions#knowledge-insight",
      },
    ],
  },
  {
    id: "services",
    label: "Services & Capabilities",
    href: "/services",
    dropdown: [
      {
        title: "01 · AI Advisory",
        description: "Think & Strategise — AI strategy, readiness & transformation roadmaps",
        href: "/services#advisory",
      },
      {
        title: "02 · AI Engineering",
        description: "Design & Build — AI apps, agents, Voice AI, LLMs & RAG platforms",
        href: "/services#engineering",
      },
      {
        title: "03 · AI Automation",
        description: "Automate & Optimise — Intelligent workflows & enterprise orchestration",
        href: "/services#automation",
      },
      {
        title: "AI Capabilities & Tech Stack",
        description: "7 core AI delivery capabilities & 5 enterprise technology layers",
        href: "/services#capabilities",
      },
      {
        title: "Industries We Serve",
        description: "Tailored AI solutions across 8 key industry verticals",
        href: "/services#industries",
      },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    dropdown: [
      {
        title: "Articles & Perspectives",
        description: "Viewpoints on enterprise AI adoption, ROI & agentic workflows",
        href: "/insights#articles",
      },
      {
        title: "Case Studies",
        description: "Measurable business outcomes from real AI implementations",
        href: "/insights#case-studies",
      },
      {
        title: "Industry Use Cases",
        description: "Applied AI use cases across 8 industry verticals",
        href: "/insights#industry-use-cases",
      },
      {
        title: "AI Guides & Playbooks",
        description: "Practical frameworks for readiness, RAG & automation rollout",
        href: "/insights#ai-playbooks",
      },
      {
        title: "Webinars & Events",
        description: "Live solution demos, briefings & architectural walkthroughs",
        href: "/insights#webinars-events",
      },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
  },
];
