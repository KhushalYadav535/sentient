export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  tagline: string;
  summary: string;
  detailedTitle: string;
  offerings: string[];
  underlyingCapabilities: string[];
}

export interface BusinessSolution {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  offerings: string[];
  underlyingCapabilities: string[];
  relatedIslandSlug: string;
}

export interface AiCapabilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface IndustrySolutionGroup {
  category: string;
  items: string[];
}

export interface IndustryVertical {
  id: string;
  number: string;
  title: string;
  servicesApplicable: string[];
  solutionGroups: IndustrySolutionGroup[];
  underlyingCapabilities: string[];
}

export interface TechnologyPlatform {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ResourceCategory {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const SERVICES_PORTFOLIO: ServicePillar[] = [
  {
    id: "advisory",
    code: "01",
    title: "AI Advisory",
    tagline: "Think & Strategise",
    summary: "AI strategy, consulting and transformation roadmaps.",
    detailedTitle: "AI Strategy & Consulting",
    offerings: [
      "AI Opportunity Assessment",
      "AI Readiness Assessment",
      "AI Use Case Identification & Prioritisation",
      "AI Strategy & Roadmap",
      "AI Business Case & ROI Assessment",
      "AI Governance & Adoption Strategy",
    ],
    underlyingCapabilities: [
      "AI Strategy & Advisory",
      "Business Process Analysis",
      "AI Maturity Assessment",
      "ROI Modelling",
      "AI Governance",
      "Enterprise Architecture",
    ],
  },
  {
    id: "engineering",
    code: "02",
    title: "AI Engineering",
    tagline: "Design & Build",
    summary: "AI applications, agents, enterprise solutions and integrations.",
    detailedTitle: "AI Application Engineering",
    offerings: [
      "Custom AI Application Development",
      "AI Agent Development",
      "Generative AI Applications",
      "Conversational AI Applications",
      "Voice AI Solutions",
      "Enterprise Knowledge Assistants",
      "Predictive AI & Intelligent Analytics",
      "AI-Powered Web & Mobile Applications",
      "AI Product & Platform Development",
    ],
    underlyingCapabilities: [
      "AI Agents & Agentic AI",
      "LLM Engineering",
      "Prompt Engineering",
      "RAG Architecture",
      "Model Fine-tuning",
      "AI Application Architecture",
      "Frontend & Backend Engineering",
      "Data Engineering",
      "AI Testing & Evaluation",
    ],
  },
  {
    id: "automation",
    code: "03",
    title: "AI Automation",
    tagline: "Automate & Optimise",
    summary:
      "Intelligent workflows, business process automation, AI agents and system orchestration.",
    detailedTitle: "Business Process & AI Automation",
    offerings: [
      "Customer Service & Communication Automation",
      "Sales & Marketing Automation",
      "Operations & Workflow Automation",
      "Document & Data Automation",
      "Finance & Collections Automation",
      "Knowledge & Business Intelligence Automation",
      "Enterprise Application & API Integration",
    ],
    underlyingCapabilities: [
      "AI Agents",
      "Voice AI",
      "Conversational AI",
      "LLMs & RAG",
      "Document AI",
      "Predictive AI",
      "Workflow Orchestration",
      "System Integrations",
    ],
  },
];

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: "customer-engagement",
    number: "01",
    title: "Customer Engagement & Experience Solutions",
    shortDescription:
      "AI customer support, voice assistants, omnichannel messaging & query automation.",
    relatedIslandSlug: "grow-my-business",
    offerings: [
      "AI-Powered Customer Support",
      "AI Voice Assistants",
      "Customer Enquiry & Query Management",
      "Complaint & Service Request Management",
      "Appointment & Booking Automation",
      "WhatsApp & Messaging Automation",
      "Customer Notifications & Follow-ups",
      "Omnichannel Communication",
    ],
    underlyingCapabilities: [
      "Voice AI & Speech Recognition",
      "Conversational AI",
      "Natural Language Processing (NLP)",
      "LLM-Based Response Generation",
      "AI Agents & Virtual Assistants",
      "Intent Recognition & Entity Extraction",
      "Multilingual AI & Translation",
      "Retrieval-Augmented Generation (RAG)",
      "Sentiment & Emotion Analysis",
      "Real-Time Speech & Text Processing",
    ],
  },
  {
    id: "growth-revenue",
    number: "02",
    title: "Growth & Revenue Solutions",
    shortDescription:
      "AI lead capture, qualification, sales assistants, pipeline & retention automation.",
    relatedIslandSlug: "grow-my-business",
    offerings: [
      "AI Lead Capture & Qualification",
      "Lead Distribution & Assignment",
      "Automated Lead Follow-ups & Nurturing",
      "AI Sales Assistants",
      "Sales Pipeline & Opportunity Management",
      "Marketing Campaign Automation",
      "Social Media Content & Engagement Automation",
      "Customer Retention Campaigns",
    ],
    underlyingCapabilities: [
      "AI Sales Agents",
      "Conversational AI",
      "Lead Scoring & Predictive Analytics",
      "Customer Behaviour Analysis",
      "Generative AI & Content Generation",
      "Personalisation & Recommendation Engines",
      "Predictive Lead Conversion",
      "Sentiment & Engagement Analysis",
      "Marketing Intelligence",
      "Workflow Orchestration",
    ],
  },
  {
    id: "document-data",
    number: "03",
    title: "Document & Data Automation",
    shortDescription:
      "Intelligent document processing, AI extraction, classification, KYC & digitisation.",
    relatedIslandSlug: "too-much-time-wasted",
    offerings: [
      "Intelligent Document Processing",
      "AI-Based Data Extraction",
      "Document Classification & Categorisation",
      "Data Validation & Verification",
      "Form & Application Processing",
      "Invoice & Purchase Order Processing",
      "KYC & Customer Document Processing",
      "Document Digitisation & Information Retrieval",
    ],
    underlyingCapabilities: [
      "Document AI",
      "Optical Character Recognition (OCR)",
      "Intelligent Data Extraction",
      "Computer Vision",
      "Natural Language Processing",
      "LLM-Based Document Understanding",
      "Document Classification Models",
      "Entity Recognition & Information Extraction",
      "Data Validation & Anomaly Detection",
      "Intelligent Document Search",
    ],
  },
  {
    id: "finance-accounting",
    number: "04",
    title: "Finance & Accounting Solutions",
    shortDescription:
      "AP/AR automation, invoicing, reconciliation, expense approvals & financial MIS.",
    relatedIslandSlug: "better-control-of-business",
    offerings: [
      "Accounts Payable Automation",
      "Accounts Receivable Automation",
      "Invoice & Billing Automation",
      "Payment Processing Workflows",
      "Bank & Payment Reconciliation",
      "Expense Management Automation",
      "Financial Approval Workflows",
      "Financial Reporting & MIS",
    ],
    underlyingCapabilities: [
      "Financial Document Intelligence",
      "AI-Based Data Extraction",
      "Transaction Classification",
      "Intelligent Reconciliation",
      "Anomaly & Fraud Detection",
      "Predictive Analytics",
      "AI Agents for Financial Operations",
      "Natural Language Querying",
      "Workflow Automation",
      "Financial Data Analytics",
    ],
  },
  {
    id: "collections-recovery",
    number: "05",
    title: "Collections & Recovery Automation",
    shortDescription:
      "AI voice & WhatsApp collection assistants, promise-to-pay & overdue follow-ups.",
    relatedIslandSlug: "something-isnt-working",
    offerings: [
      "Automated Payment Follow-ups",
      "AI Voice-Based Collection Assistants",
      "WhatsApp Collection Automation",
      "Promise-to-Pay Management",
      "Overdue Account Follow-ups",
      "Collection Agent Assistance",
      "Payment Status & Collection Tracking",
    ],
    underlyingCapabilities: [
      "Voice AI & Conversational AI",
      "Multilingual Speech Recognition",
      "AI Calling Agents",
      "Natural Language Understanding",
      "Customer Segmentation & Risk Profiling",
      "Predictive Payment Behaviour",
      "Intelligent Follow-up Scheduling",
      "Sentiment & Intent Analysis",
      "Personalised Communication",
      "Agent Assist & Human Escalation",
    ],
  },
  {
    id: "knowledge-insight",
    number: "06",
    title: "Knowledge & Business Insight Solution",
    shortDescription:
      "Enterprise AI knowledge assistants, RAG search, MIS, dashboards & decision support.",
    relatedIslandSlug: "help-figuring-things-out",
    offerings: [
      "Enterprise AI Knowledge Assistants",
      "Internal Knowledge & Policy Assistants",
      "AI-Powered Search & Information Retrieval",
      "Management Information Systems (MIS)",
      "Automated Business Reporting",
      "AI-Powered Data Analysis",
      "Business Performance Dashboards",
      "Intelligent Alerts & Decision Support",
    ],
    underlyingCapabilities: [
      "Generative AI & LLMs",
      "Retrieval-Augmented Generation (RAG)",
      "Enterprise Search & Semantic Search",
      "Knowledge Graphs",
      "Natural Language Querying",
      "TEXT-to-SQL",
      "Predictive Analytics",
      "AI-Based Data Interpretation",
      "Automated Insight Generation",
      "Intelligent Recommendation Systems",
    ],
  },
];

export const AI_CAPABILITIES: AiCapabilityItem[] = [
  {
    id: "ai-agents",
    number: "01",
    title: "AI Agents & Agentic Workflows",
    description:
      "Autonomous and human-in-the-loop multi-step agents that plan, execute, and coordinate enterprise tasks.",
  },
  {
    id: "voice-conversational",
    number: "02",
    title: "Voice AI & Conversational AI",
    description:
      "Real-time multilingual voice calling agents, WhatsApp bots, and omnichannel conversational assistants.",
  },
  {
    id: "generative-ai",
    number: "03",
    title: "Generative AI & LLM Applications",
    description:
      "Production LLM engineering, prompt systems, fine-tuning, guardrails, and evaluation pipelines.",
  },
  {
    id: "document-intelligence",
    number: "04",
    title: "Document Intelligence",
    description:
      "OCR, computer vision, entity extraction, and automated validation across invoices, KYC, contracts, and forms.",
  },
  {
    id: "knowledge-rag",
    number: "05",
    title: "Knowledge AI & RAG",
    description:
      "Semantic enterprise search, knowledge graphs, TEXT-to-SQL, and grounded internal policy assistants.",
  },
  {
    id: "predictive-analytics",
    number: "06",
    title: "Predictive Analytics",
    description:
      "Lead scoring, churn & payment behaviour forecasting, anomaly detection, and executive decision intelligence.",
  },
  {
    id: "workflow-orchestration",
    number: "07",
    title: "Workflow Orchestration & Integrations",
    description:
      "Reliable bi-directional APIs and event-driven automation bridging ERP, CRM, billing, and operational systems.",
  },
];

export const TECHNOLOGY_PLATFORMS: TechnologyPlatform[] = [
  {
    id: "ai-llm-platforms",
    number: "01",
    title: "AI & LLM Platforms",
    description:
      "Foundation models, agent frameworks, speech/voice engines, vector databases, and evaluation harnesses.",
  },
  {
    id: "automation-platforms",
    number: "02",
    title: "Automation Platforms",
    description:
      "Orchestration engines, RPA bots, event queues, and low-latency messaging connectors.",
  },
  {
    id: "cloud-infrastructure",
    number: "03",
    title: "Cloud & Infrastructure",
    description:
      "Scalable cloud-native hosting, containerized microservices, GPU inference, and enterprise security controls.",
  },
  {
    id: "data-knowledge-platforms",
    number: "04",
    title: "Data & Knowledge Platforms",
    description:
      "Modern data warehouses, ETL/ELT pipelines, semantic search indexes, and BI analytics layers.",
  },
  {
    id: "enterprise-apps-apis",
    number: "05",
    title: "Enterprise Applications & APIs",
    description:
      "Seamless ERP, CRM, HRMS, accounting, WhatsApp Business, and telephony integrations.",
  },
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: "healthcare",
    number: "01",
    title: "Healthcare & Life Sciences",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Customer & Communication Automation",
        items: [
          "Patient enquiry and support",
          "Appointment scheduling and reminders",
          "Patient feedback and complaint management",
        ],
      },
      {
        category: "Operations & Workflow Automation",
        items: [
          "Patient onboarding and registration",
          "Hospital workflow and approval automation",
          "Staff and operational coordination",
        ],
      },
      {
        category: "Document & Data Automation",
        items: [
          "Medical document processing",
          "Patient record and prescription data extraction",
          "Insurance and claim document processing",
        ],
      },
      {
        category: "Knowledge & Business Intelligence",
        items: [
          "Clinical and operational knowledge assistants",
          "Hospital MIS and performance dashboards",
        ],
      },
    ],
    underlyingCapabilities: [
      "Voice AI & Conversational AI",
      "AI Agents & Agentic Workflows",
      "LLMs & RAG",
      "Document AI & OCR",
      "Predictive Analytics",
      "Workflow Orchestration",
    ],
  },
  {
    id: "bfsi",
    number: "02",
    title: "Banking & Financial Services",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Customer & Communication Automation",
        items: [
          "AI banking helpdesk",
          "Customer enquiry and service request management",
          "Voice and WhatsApp banking assistants",
        ],
      },
      {
        category: "Document & Data Automation",
        items: [
          "KYC document processing",
          "Loan application and financial document processing",
          "Document verification and data extraction",
        ],
      },
      {
        category: "Collections & Recovery Automation",
        items: [
          "EMI and loan repayment reminders",
          "Credit card payment reminders",
          "AI-based collection assistants & promise-to-pay tracking",
        ],
      },
      {
        category: "Knowledge & Business Intelligence",
        items: [
          "Banking policy and product knowledge assistants",
          "Branch, portfolio and collection analytics",
        ],
      },
    ],
    underlyingCapabilities: [
      "Voice AI & Conversational AI",
      "AI Calling Agents",
      "LLMs & RAG",
      "Document AI & OCR",
      "Predictive Analytics & Risk Profiling",
      "TEXT-to-SQL & Business Intelligence",
    ],
  },
  {
    id: "education",
    number: "03",
    title: "Education",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Customer & Communication Automation",
        items: [
          "Admission enquiries and student support",
          "Parent communication and notifications",
          "Appointment and counselling scheduling",
        ],
      },
      {
        category: "Sales & Marketing Automation",
        items: [
          "Admission lead capture and nurturing",
          "Campaign and enrolment management",
        ],
      },
      {
        category: "Document & Data Automation",
        items: [
          "Admission form processing",
          "Student document verification",
          "Certificate and academic record processing",
        ],
      },
      {
        category: "Collections & Knowledge BI",
        items: [
          "Fee reminders and outstanding fee tracking",
          "Student and academic knowledge assistants",
          "School/college MIS & enrolment dashboards",
        ],
      },
    ],
    underlyingCapabilities: [
      "Conversational AI & Voice AI",
      "Generative AI & LLMs",
      "RAG & Semantic Search",
      "Document AI & OCR",
      "Workflow Orchestration",
    ],
  },
  {
    id: "real-estate",
    number: "04",
    title: "Real Estate",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Customer & Sales Automation",
        items: [
          "Property enquiry assistants & site visit scheduling",
          "Property lead capture and qualification",
          "Automated lead nurturing & pipeline management",
        ],
      },
      {
        category: "Operations & Document Automation",
        items: [
          "Property booking workflows & customer onboarding",
          "Agreement, contract and KYC document processing",
          "Property document extraction and classification",
        ],
      },
      {
        category: "Collections & Knowledge BI",
        items: [
          "Instalment, payment reminders & overdue follow-ups",
          "Property & project information assistants",
          "Sales performance & inventory reporting",
        ],
      },
    ],
    underlyingCapabilities: [
      "AI Sales Agents",
      "Voice AI & Conversational AI",
      "Lead Scoring & Predictive Analytics",
      "Document AI & OCR",
      "LLMs & RAG",
    ],
  },
  {
    id: "manufacturing",
    number: "05",
    title: "Manufacturing",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Operations & Workflow Automation",
        items: [
          "Purchase and procurement workflows",
          "Production-related workflow coordination",
          "Quality and maintenance request workflows",
        ],
      },
      {
        category: "Document & Finance Automation",
        items: [
          "Purchase order, quality & inspection document processing",
          "Vendor invoice processing & AP/AR reconciliation",
        ],
      },
      {
        category: "Collections & Knowledge BI",
        items: [
          "Dealer and B2B payment reminders",
          "SOP and technical knowledge assistants",
          "Production, quality & operational dashboards",
        ],
      },
    ],
    underlyingCapabilities: [
      "AI Agents & Agentic Workflows",
      "Predictive Analytics",
      "Computer Vision",
      "Document AI & OCR",
      "Anomaly Detection",
    ],
  },
  {
    id: "distribution-logistics",
    number: "06",
    title: "Distribution & Logistics",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Operations & Customer Automation",
        items: [
          "Order enquiry, status & delivery notifications",
          "Order processing, fulfilment & dispatch coordination",
          "Inventory, stock & supplier workflows",
        ],
      },
      {
        category: "Document & Finance Automation",
        items: [
          "Invoice, delivery challan & purchase order processing",
          "Transport and logistics document processing",
          "Vendor/customer invoicing & payment reconciliation",
        ],
      },
      {
        category: "Collections & Knowledge BI",
        items: [
          "Distributor and dealer outstanding reminders",
          "Product and inventory knowledge assistants",
          "Sales, distribution MIS & stock movement dashboards",
        ],
      },
    ],
    underlyingCapabilities: [
      "AI Agents",
      "Voice AI & Conversational AI",
      "Document AI & OCR",
      "Predictive Analytics & Forecasting",
      "API & System Integration",
    ],
  },
  {
    id: "retail",
    number: "07",
    title: "Retail & Consumer Services",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Customer & Sales Automation",
        items: [
          "AI customer support & product recommendations",
          "Order and delivery status communication",
          "Personalised offers & customer retention campaigns",
        ],
      },
      {
        category: "Operations & Document Automation",
        items: [
          "Order, return & inventory replenishment workflows",
          "Invoice, supplier & product catalogue data extraction",
        ],
      },
      {
        category: "Knowledge & Business Intelligence",
        items: [
          "Product knowledge assistants",
          "Sales, inventory & customer behaviour analytics",
        ],
      },
    ],
    underlyingCapabilities: [
      "Conversational AI & Voice AI",
      "Recommendation & Personalisation Engines",
      "Generative AI",
      "Computer Vision",
      "NLP & Semantic Search",
    ],
  },
  {
    id: "professional-services",
    number: "08",
    title: "Professional Services",
    servicesApplicable: [
      "AI Strategy & Consulting",
      "AI Application Engineering",
      "Business Process & AI Automation",
    ],
    solutionGroups: [
      {
        category: "Client & Sales Automation",
        items: [
          "Client enquiry, support & consultation scheduling",
          "Prospect management, proposal follow-ups & client campaigns",
        ],
      },
      {
        category: "Operations & Document Automation",
        items: [
          "Client onboarding, project & resource allocation",
          "Contract, agreement & proposal intelligence",
        ],
      },
      {
        category: "Finance & Knowledge BI",
        items: [
          "Billing, expense, timesheet & receivables workflows",
          "Internal knowledge assistants & project profitability dashboards",
        ],
      },
    ],
    underlyingCapabilities: [
      "Generative AI & LLMs",
      "AI Agents",
      "RAG & Enterprise Search",
      "Document AI & OCR",
      "TEXT-to-SQL & Knowledge Graphs",
    ],
  },
];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    id: "articles",
    number: "01",
    title: "Articles & Perspectives",
    description:
      "Executive viewpoints on practical enterprise AI adoption, ROI governance, and agentic workflows.",
  },
  {
    id: "case-studies",
    number: "02",
    title: "Case Studies",
    description:
      "Real-world impact stories across automation, customer experience, document AI, and business intelligence.",
  },
  {
    id: "industry-use-cases",
    number: "03",
    title: "Industry Use Cases",
    description:
      "Sector-specific AI blueprints across healthcare, banking, education, real estate, manufacturing, logistics, retail, and professional services.",
  },
  {
    id: "ai-playbooks",
    number: "04",
    title: "AI Guides & Playbooks",
    description:
      "Step-by-step frameworks for AI readiness, build-vs-buy decisions, RAG architecture, and rollout.",
  },
  {
    id: "webinars-events",
    number: "05",
    title: "Webinars & Events",
    description:
      "Live demonstrations, architecture walkthroughs, and executive AI briefing sessions.",
  },
];
