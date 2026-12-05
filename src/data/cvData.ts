export interface Project {
  id: string;
  title: string;
  description: string;
  liveUrl: string;
  github: string;
  sector: string;
  techStack: string[];
  status?: "Live in production" | "Client engagement" | "Delivered" | "Prototype";
  client?: string;
  period?: string;
  outcomes?: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  location: string;
  date: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  date: string;
  details: string;
}

export interface LinkedInPost {
  title: string;
  date: string;
  topic: string;
  summary: string;
  url: string;
}

export interface ConsultingOffer {
  practice: string;
  headline: string;
  pitch: string;
  services: { name: string; outcome: string; deliverables: string }[];
  caseStudies: { client: string; context: string; result: string }[];
  engagementModels: string[];
  cta: { label: string; mailto: string };
}

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    subtitle: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
    credly: string;
    summary: string;
  };
  consulting: ConsultingOffer;
  competencies: string[];
  projects: Project[];
  experience: WorkExperience[];
  education: EducationItem[];
  certifications: {
    category: string;
    items: string[];
  }[];
  technicalExpertise: {
    category: string;
    skills: string[];
  }[];
  africanContext: string[];
  research: string[];
  hobbies: string[];
  linkedinPosts: LinkedInPost[];
}

export const cvData: CVData = {
  personalInfo: {
    name: "Bright C. Sikazwe",
    title: "Fractional Head of Data & AI | AI Agents · Data Platforms · Growth & Telemetry Analytics",
    subtitle: "Founder & Principal, brytesika-AI  •  Acting Principal Engineer, MultiChoice Group (a Canal+ company)",
    location: "Johannesburg, South Africa",
    email: "Bryte.sika@gmail.com",
    linkedin: "https://www.linkedin.com/in/brytesika/",
    github: "https://github.com/brytesika-AI",
    credly: "https://www.credly.com/users/bright-sikazwe",
    summary: "I help growing businesses stop arguing about their numbers and start acting on them — and I leave behind working systems, not slide decks. I join remotely, find where the data and the decisions are out of step, and ship working systems within weeks: a tested data warehouse, direct marketing feeds, machine-learning models in production, and executive reports leaders actually use to decide spend, pricing and retention. I deliver as one senior person directing a small team of AI agents under strict guardrails — read-only by default, cost-capped, additive changes only, human approval before anything reaches people — so clients get a consulting team's output at a contractor's cost, with an audit trail. Seventeen years in data and AI, eleven of them leading platforms for a ~20M-subscriber, 46-market business at MultiChoice Group (a Canal+ company). Google Cloud Professional Data Engineer and AWS Certified AI Business Strategist; in Google's Professional Agentic AI Architect programme from December 2026. Based in Johannesburg, working remotely with clients in the US, UK, Europe and the Middle East: full overlap with UK and EU hours, and mornings for US East. Available for fixed-scope projects and fractional leadership from 2 days a month."
  },
  consulting: {
    practice: "brytesika-AI — independent data & AI consultancy",
    headline: "Fractional Head of Data & AI",
    pitch: "I help growing businesses stop arguing about their numbers and start acting on them — and I leave behind working systems, not slide decks. I join remotely, find where the data and decisions are out of step, and ship working systems within weeks: a tested data warehouse, direct marketing feeds, machine-learning models in production, and executive reports leaders actually use to decide spend, pricing and retention.",
    services: [
      {
        name: "Data Foundation Sprint (4–6 weeks)",
        outcome: "A reconciled warehouse matching source to the penny.",
        deliverables: "Reconciled warehouse (BigQuery, Fabric or Databricks), direct feeds from Meta, Google Ads, GA4, Klaviyo and payments, and nightly checks that match the source to the penny."
      },
      {
        name: "Marketing Truth Fix (2–3 weeks)",
        outcome: "True CAC, ROAS and channel attribution without agency misfiling.",
        deliverables: "Find where GA4 and agency tagging misfile buyers; a rules engine that restates channels nightly; VAT-correct cost per new customer and payback by channel."
      },
      {
        name: "Retention & Churn Model (3–4 weeks)",
        outcome: "Calibrated churn scoring and commercial levers sized in your currency.",
        deliverables: "Calibrated churn scoring, value at risk, and the payment and renewal levers sized in your currency."
      },
      {
        name: "AI Agents for Operations (4–8 weeks)",
        outcome: "Production agents with human approval, evaluation and cost limits.",
        deliverables: "Agents that monitor, classify, triage and draft — with human approval, evaluation and cost limits designed in."
      },
      {
        name: "BigQuery for AI Agents (2–3 weeks)",
        outcome: "A warehouse your AI agents can query without picking the wrong table.",
        deliverables: "Raw → clean → business-ready layers, calculated fields defined once, a documentation and naming standard agents can rely on, freshness and discrepancy checks, and a side-by-side migration plan."
      },
      {
        name: "Regulated Onboarding & KYC Platforms (6–10 weeks)",
        outcome: "Secure identity checks, approvals and e-signing without email attachments.",
        deliverables: "Zero-trust portal on Google Cloud: document checks and malware scanning, role-based compliance approval, e-signing, audit log and UK GDPR retention, all in Terraform with automated tests."
      },
      {
        name: "Telemetry & Operations Intelligence (4–8 weeks)",
        outcome: "Device, network and contact-centre data joined up, so you see a problem before customers call.",
        deliverables: "One model joining device or IoT telemetry, logs, contact-centre data and customer records; root-cause and fault-isolation analytics; error-code, signal-loss and device-health monitoring; executive operations reporting for weekly reviews. Built from 11 years running this for a 14M-device, 46-market fleet."
      },
      {
        name: "Fractional Head of Data (ongoing)",
        outcome: "2–3 days a month senior data & AI leadership.",
        deliverables: "Roadmap, executive reporting, agency oversight, data governance and hiring support."
      },
      {
        name: "Data & AI Health Check (1 week)",
        outcome: "Fixed-price diagnostic: what to trust, what to fix, what to build, and what it will cost.",
        deliverables: "Diagnostic report: what to trust, what to fix, what to build, and what it will cost."
      }
    ],
    caseStudies: [
      {
        client: "Raffle House — UK prize-draw and subscription business (~£9m revenue)",
        context: "Move from manual, person-dependent reporting to an automated, tested analytics platform leadership trusts. Direct work with founders, COO, CMO and agencies.",
        result: "Rebuilt BigQuery warehouse alongside production: £23.9m revenue, 1.38m orders, 81.7k subscriptions; a 49-test nightly quality gate matching source to the penny. Direct Meta, Klaviyo, Google Ads and GA4 feeds on Cloud Run at no tool cost. Channel rules engine corrected 30% of buyers' channels (34% → 2.7% organic; recovered 10,400 email buyers). Calibrated churn model sizing ~£49k/mo likely to lapse; forecast at 16.5% error. Sized ~£56k/mo in failed payments; VAT-correct CAC; seven executive reports. Since then: 33 overlapping reporting objects consolidated to 14 with 217 legacy metrics mapped and none lost; revenue with a known marketing channel lifted from 0.9% to about 22%; a regulated prize-claim portal built on Google Cloud in place of an agency proposal; the whole warehouse runs for under £1 a month in queries."
      },
      {
        client: "UK prize-promotion business — winner verification & prize claim portal",
        context: "High-value prizes need identity documents, compliance (UK GDPR, AML/MLRO) and signed acceptance within tight windows; email-based handling risked data leaks, delays and gaps in the audit trail.",
        result: "Delivered a zero-trust portal on Google Cloud (europe-west2): five-step winner journey with embedded signing; staff portal behind Identity-Aware Proxy with role-based MLRO controls and 24-hour document grants; uploads checked by content and scanned by ClamAV before reaching encrypted storage; immutable audit log and GDPR retention; built in Terraform and covered by 29 test suites (344 tests)."
      },
      {
        client: "MultiChoice Group (a Canal+ company) — enterprise data & AI leadership",
        context: "Enterprise data & AI leadership for a ~20M-subscriber, 46-market business running a 14-million-device transformation programme.",
        result: "Led the Technical Calls Intelligence Platform (140,798 calls, 12 value streams, migrated from Microsoft Fabric to AWS, live) and five-agent incident-triage pipeline. Guided fix for ~1.4M devices; cut security exposure from 52% to under 1%. Built the executive operations reporting VP-level reviews run on (E16 and E36 error trends, signal-loss events, decoder performance, customer impact by region) and one framework joining call-centre data, device telemetry, engineering logs and customer behaviour, so issues are found before customers call."
      }
    ],
    engagementModels: [
      "Data Foundation Sprint (4–6 weeks) — warehouse, direct feeds, nightly penny-level reconciliation.",
      "Marketing Truth Fix (2–3 weeks) — channel attribution cleanup, rules engine, VAT-correct CAC.",
      "Retention & Churn Model (3–4 weeks) — calibrated ML scoring, value at risk, payment levers.",
      "AI Agents for Operations (4–8 weeks) — monitoring, triage, classification with human-in-the-loop guardrails.",
      "BigQuery for AI Agents (2–3 weeks) — layered model, documentation standard, quality checks and migration plan so agents pick the right table.",
      "Regulated Onboarding & KYC Platforms (6–10 weeks) — zero-trust document collection, malware scanning, MLRO approval, e-signing and audit trail on Google Cloud.",
      "Telemetry & Operations Intelligence (4–8 weeks): device, log and contact-centre data joined up for root cause, device health and executive operations reporting.",
      "Fractional Head of Data (ongoing) — 2–3 days a month roadmap, reporting, governance & hiring.",
      "Data & AI Health Check (1 week) — fixed-price diagnostic on trust, fixes, builds and costs."
    ],
    cta: {
      label: "Book a discovery call",
      mailto: "mailto:Bryte.sika@gmail.com?subject=Consulting%20enquiry%20via%20AI%20Digital%20Twin"
    }
  },
  competencies: [
    "Enterprise AI, Data & Digital Strategy — define and execute data/AI strategy tied to business priorities; strategic roadmaps and investment prioritisation; drive AI adoption from concept through scaling to value realisation across a 46-market enterprise.",
    "Business Value Realisation — AI and analytics delivering measurable outcomes (a 52%→<1% risk reduction, segmentation driving marketing addressability across ~5.5M customers, VAT-correct CAC/ROAS reshaping spend decisions); value tracking and benefits reporting built in.",
    "Capability Enablement & Industrialisation — define data/AI architecture, platform standards, governance and lifecycle management; secure, reliable, cost-effective solutions (pennies-a-day builds, 97%+ query-cost reductions).",
    "AI & Data Governance (ethics, risk, privacy) — authored an enterprise responsible-AI standard (Build→Secure→Evaluate→Ship); data-quality registers with sign-off; PII protection, least-privilege IAM; doctoral specialism in ethical and responsible AI.",
    "Workforce Enablement & Stakeholder Partnership — build data/AI literacy and standards consumed by teams of engineers; mentor analysts and engineers, Monash University IT students (2026 Alumni to Student Mentoring Program) and fellow candidates in Google Cloud's Professional Cloud Architect certification cohort; partner directly with CEOs, senior VPs and business leaders on commercial value."
  ],
  projects: [
    {
      id: "raffle-house",
      title: "Raffle House | Growth Analytics & ML Platform",
      description: "UK subscription brand (~£9m). Six weeks: tested BigQuery warehouse (49-test nightly quality gate), direct Meta/Klaviyo/Google Ads/GA4 feeds, channel engine correcting 30% of buyers' channels (34% → 2.7% organic), calibrated churn model (~£49k/month at risk), forecast at 16.5% error, seven executive reports, all running for pennies a day.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Growth & Commerce",
      techStack: ["BigQuery", "BigQuery ML", "Cloud Run", "Secret Manager", "GA4", "Meta Marketing API", "Klaviyo", "Google Ads", "Claude MCP"],
      status: "Client engagement",
      client: "Raffle House",
      period: "Sept 2026 – present",
      outcomes: [
        "Rebuilt BigQuery warehouse alongside production: £23.9m all-time revenue, 1.38m orders, 81.7k subscriptions; a 49-test nightly quality gate (36 hard stops) matching source to the penny.",
        "Direct Meta, Klaviyo, Google Ads and GA4 feeds on Cloud Run with secrets in Secret Manager at no tool cost.",
        "Channel rules engine corrected 30% of buyers' channels: GA4 showed organic social at 34%, true was 2.7%; recovered 10,400 email buyers filed as 'Unassigned'.",
        "Calibrated churn model (2.9× lift in riskiest 10%; held on unseen month) sizing ~£49k/month likely to lapse; forecast back-tested at 16.5% error (vs 24% baseline).",
        "Consolidated 33 overlapping reporting objects into 14 (6 dimensions, 5 facts) with 217 legacy metrics mapped and none lost; nine scheduled queries replaced by one orchestrated nightly build.",
        "Lifted revenue with a known marketing channel from 0.9% to about 22% by matching GA4 user IDs to customer IDs; whole warehouse runs for under £1 a month in queries.",
        "Wrote the team-wide AI assistant prompt that routes every question to verified tables with freshness checks, cost limits and caveats."
      ]
    },
    {
      id: "prize-claim-portal",
      title: "Winner Verification & Prize Claim Portal | Regulated KYC on Google Cloud",
      description: "Zero-trust portal for a UK prize-promotion business: a guided five-step winner journey (identity details, document upload, MLRO KYC review, handover scheduling, embedded contract signing) and a separate staff compliance portal, on Google Cloud (europe-west2).",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Growth & Commerce",
      techStack: ["TypeScript", "React", "Fastify", "Cloud Run", "Terraform", "Identity-Aware Proxy", "ClamAV", "Secret Manager", "Playwright"],
      status: "Client engagement",
      client: "UK prize-promotion business (anonymised)",
      period: "Oct 2026 – present",
      outcomes: [
        "Every uploaded identity document is checked by file content, held in a quarantine bucket, scanned by an event-driven ClamAV service and only then moved to an encrypted clean bucket.",
        "Staff portal behind Identity-Aware Proxy with verified tokens, role-based access separating staff from MLRO/compliance officers, 24-hour document access grants and an immutable audit log of every view, download and approval.",
        "Embedded e-signing with verified webhooks, automatic signature clearing if a winner switches prize option, and PDF archival to Cloud Storage.",
        "Provisioned entirely in Terraform: pinned containers, least-privilege service accounts with no long-lived keys, Secret Manager, secret-leak and dependency scanning, audit-log alerting, UK GDPR retention scheduling and incident runbooks.",
        "29 automated test suites (344 unit, access-control, security and end-to-end browser tests)."
      ]
    },
    {
      id: "technical-calls-platform",
      title: "Technical Calls Intelligence Platform — MultiChoice",
      description: "140,798 customer calls mapped to 12 value streams, failed decisions and owners; proved on Fabric, now live on serverless AWS with Bedrock batch inference; ranked intervention portfolio with agreed KPIs.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Microsoft Fabric", "AWS S3", "AWS Glue", "Step Functions", "EventBridge", "Athena", "Bedrock Batch", "PySpark", "POPIA Masking"],
      status: "Live in production",
      client: "MultiChoice Group (a Canal+ company)",
      period: "2026",
      outcomes: [
        "Medallion lakehouse over 140,798 call records (140,796 unique after removing duplicates) with protected keys, masked identifiers and zero validation failures.",
        "AI classification taxonomy covering 12 value streams and 60+ structured output fields mapping calls to failed upstream decisions and accountable owners.",
        "Migrated from Microsoft Fabric to serverless AWS (S3, Glue, Step Functions, Athena, Bedrock batch inference) allowing costs to scale dynamically with use.",
        "Ranked intervention portfolio with agreed operational KPIs across preventable calls, digital channel migration, and automation potential."
      ]
    },
    {
      id: "incident-triage-pipeline",
      title: "Five-Agent Incident Triage Pipeline — MultiChoice",
      description: "Five-agent triage of priority incidents in production, with human escalation and evaluation gates before release.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Multi-Agent System", "Live Operational Data", "Human-in-the-Loop", "Tool Execution", "Evaluation Harness"],
      status: "Live in production",
      client: "MultiChoice Group",
      period: "2026",
      outcomes: [
        "Five-agent classification pipeline running on live operational data with autonomous tool usage and incident reasoning.",
        "Human escalation gates ensuring complex or low-confidence operational incidents transfer seamlessly to staff.",
        "Governed under written Build → Secure → Evaluate → Ship standard; portfolio-wide audit validated and resolved four P0 issues."
      ]
    },
    {
      id: "support-call-classifier",
      title: "Support Call Transcript Classifier — MultiChoice",
      description: "LLM classification of support calls by decoder error code, with personal data masked before any model call; separates network faults from billing blockers.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Local LLMs", "Ollama", "LangChain", "Claude API", "Regex PII Masking", "Llama 3.1"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "Sept 2026",
      outcomes: [
        "Automated classification engine routing customer support conversations by decoder error code to resolve network vs billing blockers first time.",
        "Rigorous pattern-based PII masking ensuring customer personal data is scrubbed before reaching any LLM endpoint.",
        "Local 5-agent Llama 3.1 implementation processed 106,761 call records end-to-end entirely within on-premise infrastructure without external data egress."
      ]
    },
    {
      id: "fsu-cca-upgrade",
      title: "FSU/CCA Fleet Upgrade Analytics — CANAL+ & MultiChoice",
      description: "Data lead for a 14M-device, 46-country rollout with CANAL+: daily executive view, adoption 28% → 55%+ in six days, fault isolated on ~1.6M devices, exposure cut from 52% to under 1%.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Python", "Azure Blob", "Fleet Telemetry", "Root-Cause Analytics", "Power BI", "Executive Dashboards"],
      status: "Delivered",
      client: "MultiChoice and CANAL+",
      period: "2026",
      outcomes: [
        "Delivered daily executive analytics enabling leadership to steer the 14M+ device, 46-country security software programme.",
        "Accelerated trial group adoption from 28% to 55%+ within six days.",
        "Isolated root cause of fleet fault affecting ~1.6M devices, guiding targeted remediation for ~1.4M devices.",
        "Reduced security-integrity exposure across fleet devices from 52% to under 1%."
      ]
    },
    {
      id: "epl-fan-segmentation",
      title: "EPL Viewer Cohorts & Fan Segmentation — CANAL+ & MultiChoice",
      description: "489,425 smartcards classified by EPL viewing intensity into four campaign cohorts; 298,772 activatable customers sent to marketing automation; 8× gap with the Paris team resolved into a joint standard.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Databricks SQL", "Python", "Power BI", "Decoder Telemetry", "Proxy Modelling", "Marketing Automation"],
      status: "Delivered",
      client: "CANAL+ (via MultiChoice Advanced Analytics)",
      period: "2026",
      outcomes: [
        "Classified 489,425 connected smartcards by cumulative EPL viewing minutes into Retain, Win-Back, Upsell, and Awareness cohorts.",
        "Fed 298,772 campaign-ready activatable customers directly to marketing-automation platforms.",
        "Resolved an 8× telemetry gap with CANAL+ Paris team, establishing an agreed cross-border joint standard.",
        "Estimated Football Affinity Scores across the ~5.5M unconnected subscriber base."
      ]
    },
    {
      id: "enterprise-telemetry-platform",
      title: "Enterprise Telemetry Platform — MultiChoice",
      description: "Telemetry pipelines for 14M connected devices across 46 markets on BigQuery, Fabric, Databricks and dbt; re-engineered log mining cut processing time and compute cost.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["GCP BigQuery", "Microsoft Fabric", "Databricks", "dbt", "PySpark", "High-Volume Telemetry"],
      status: "Live in production",
      client: "MultiChoice Group",
      period: "2019 – Present",
      outcomes: [
        "Core telemetry pipelines processing signals from 14M connected devices and 20M subscribers across 46 markets.",
        "Multi-cloud enterprise data platform integrating BigQuery, Microsoft Fabric, Databricks, and dbt.",
        "Re-engineered server-side log filtering and parallel ingestion, drastically reducing compute runtime and cloud spend."
      ]
    },
    {
      id: "firmware-no-go",
      title: "Firmware Release Governance — 4.5M Devices",
      description: "Real-time log ingestion and exception monitoring across 27M+ endpoints during a firmware trial; the evidence led to a data-driven No-Go on one build and governed the safe shipment of 4.5M devices.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Log Ingestion", "Exception Monitoring", "Azure Blob", "Python", "Power BI"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2025 – 2026",
      outcomes: [
        "Detected kernel-level failures across 27M+ endpoints during the Home Ultra VIP firmware trial.",
        "Evidence supported a data-driven No-Go on Firmware Build B15.2.",
        "Governed the safe shipment of 4.5M devices, enabling ~R710M in projected technology cost savings."
      ]
    },
    {
      id: "explora-rca",
      title: "Explora 3B Reboot-Loop Forensic Root Cause",
      description: "Fleet-wide forensic analysis of a decoder reboot loop affecting ~80% of a cohort: ~72K lines of raw device logs traced to three reinforcing causes and a prioritised fix plan.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Python", "Log Forensics", "Azure Blob SDK", "Telemetry Analytics"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2026",
      outcomes: [
        "Parsed ~72,000 lines of raw Irdeto IMW logs and a 674-row telemetry export.",
        "Isolated tuner error spikes (~1,800× the median), an OTA scheduler computing against the 1970 Unix epoch, and a synchronised fleet spike from 58% to 80%.",
        "Delivered a six-item P1/P2 remediation plan to engineering."
      ]
    },
    {
      id: "contact-centre-surge",
      title: "Contact-Centre Surge Root Cause — 94,490 Contacts",
      description: "A 12-category AI taxonomy classified a contact-centre surge after a security software rollout and tied it to accounts and smartcards so operations could act.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["LLM Classification", "MECE Taxonomy", "Python", "Power BI"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "Sept 2026",
      outcomes: [
        "Classified 94,490 contacts into a 12-category taxonomy.",
        "Resolved 89.8% of contacts to account level, linking calls to specific entitlement issues.",
        "Gave Platform Operations & Broadcast leadership the root cause."
      ]
    },
    {
      id: "genai-call-ensemble",
      title: "GenAI Call-Centre Classification Ensemble",
      description: "Production ensemble of Gemini 2.5 Flash and Qwen2.5-7B classifying 10K+ daily call-centre interactions against the Customer, Hardware, Account, Programming framework.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Gemini 2.5 Flash", "Qwen2.5-7B", "JSON Schema Guards", "Python"],
      status: "Live in production",
      client: "MultiChoice Group",
      period: "2025 – 2026",
      outcomes: [
        "Processes 10K+ call-centre interactions a day.",
        "~92% error reduction.",
        "Alongside it: a real-time churn-intelligence pipeline on Databricks turning voice logs into churn-risk and CSAT metrics."
      ]
    },
    {
      id: "addressable-tv-video-ai",
      title: "Addressable TV Advert Detection — Multimodal AI",
      description: "Multimodal video pipeline that detects adverts automatically for the Addressable TV field trial, with schema checks on every model output.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Gemini 2.5 Flash", "Azure ML", "Azure Blob", "JSON Schema Guards"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2025 – 2026",
      outcomes: [
        "Automated advert detection in broadcast video for the Addressable TV trial.",
        "JSON-schema guards on every model response before results are used."
      ]
    },
    {
      id: "dstv-stream-growth",
      title: "DStv Stream Growth Case — 12.89M Devices",
      description: "Executive growth analysis built programmatically from ~12.89M active devices, correcting a material error in the opportunity size.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Python", "Databricks", "Executive Reporting"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2026",
      outcomes: [
        "Reframed DStv Stream as a ~9× growth opportunity from ~12.89M active devices.",
        "Caught and corrected a material 17× figure to ~9×.",
        "13-slide executive report generated from code, so it can be refreshed."
      ]
    },
    {
      id: "tech-debt-transformation",
      title: "Engineering Technical-Debt Programme",
      description: "Quantified the engineering backlog so leadership could fund the fixes that block launches.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Power BI", "Backlog Analytics", "Executive Dashboards"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2025 – 2026",
      outcomes: [
        "Quantified 2,400+ issues: 58% unresolved for over a year, ~700 launch-critical.",
        "Backlog categorisation dashboards in Power BI.",
        "Secured executive sponsorship for the remediation programme."
      ]
    },
    {
      id: "kpi-data-contracts",
      title: "Enterprise KPI Definitions & Data Contracts",
      description: "One set of KPI definitions and data contracts for cross-platform reporting, plus a live synergy dashboard for the MultiChoice–Canal+ integration.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI",
      sector: "Telco & IoT",
      techStack: ["Databricks", "Amplitude", "Power BI", "Data Contracts"],
      status: "Delivered",
      client: "MultiChoice Group",
      period: "2025 – 2026",
      outcomes: [
        "Data contracts with T+1 delivery and ≥99% completeness checks across Databricks and Amplitude.",
        "Real-time PMO synergy dashboard for the MultiChoice–Canal+ integration.",
        "~ZAR30M a year saved through a data-archive lifecycle on AWS S3 and Azure Data Lake."
      ]
    },
    {
      id: "chicken-iq",
      title: "ChickenIQ Poultry App",
      description: "Vibrant, design-first poultry disease diagnosis and yield prediction app. Fully local-storage persisted, features multi-language support (English, Bemba, Nyanja) and interactive diagnosis questions.",
      liveUrl: "https://chicken-iq.pages.dev",
      github: "#",
      sector: "Agriculture & Health",
      techStack: ["React", "Vite", "Tailwind CSS", "Local Storage", "Internationalization"],
      status: "Live in production",
      client: "brytesika-AI",
      period: "2026",
      outcomes: [
        "Offline-first poultry advice app detecting disease via Cloudflare Workers AI with ResNet-50 filter before Llama vision.",
        "Benchmarked against Hy-Line Brown breed standards; includes interactive Test Lab and trilingual support (English, Bemba, Nyanja)."
      ]
    },
    {
      id: "strategylab-ai",
      title: "StrategyLab AI | McKinsey-Grade Business Strategy Decision Engine",
      description: "McKinsey-grade business strategy decision engine providing analytical frameworks, structured MECE problem-solving, and automated strategic validation of business initiatives using agentic LLM workflows.",
      liveUrl: "https://strategylab-ai.bryte-sika.workers.dev/",
      github: "https://github.com/brytesika-AI/AI-Strategy-tools",
      sector: "Strategy & Politics",
      techStack: ["Cloudflare Workers", "React", "AI Decision Engine", "McKinsey Frameworks", "MECE"],
      status: "Prototype"
    },
    {
      id: "merchant-gameboard",
      title: "Merchant Gameboard | Informal-Merchant Health Intelligence",
      description: "Live, explainable view of informal-merchant health built from payment-terminal signals, modelled on a South African fintech environment (100k+ terminals, ~3M daily transactions across spaza shops in Soweto, Khayelitsha, Umlazi, Tembisa and Mitchells Plain). Gemini 2.5 Flash explainability chips (source · reasoning · confidence + recommended action), zero-shot merchant-pattern classification, and World Bank macro indicators — on synthetic PaySim data with SASSA grant surges and load-shedding dips.",
      liveUrl: "https://merchant-gameboard.pages.dev",
      github: "https://github.com/brytesika-AI/Merchant-Gameboard",
      sector: "Fintech",
      techStack: ["Cloudflare Pages Functions", "Hono", "Gemini 2.5 Flash", "Hugging Face Zero-Shot", "World Bank API", "PaySim Synthetic Data"],
      status: "Prototype"
    },
    {
      id: "brytesika-fintech",
      title: "BryteSika Fintech Platform",
      description: "AI-driven financial-services ecosystem consolidating three platforms: an Autonomous Field Ops engine (agent routing, geotagged offline collection, agent wallets), a Proactive Credit Co-Pilot (real-time credit-risk scoring, dynamic limits, automated recovery alerts), and a Zero-Touch onboarding engine (KYC/AML, document OCR, fraud screening, instant account provisioning).",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI/Fintech",
      sector: "Fintech",
      techStack: ["Python", "FastAPI", "Node.js", "scikit-learn", "Redis", "PostgreSQL"],
      status: "Prototype"
    },
    {
      id: "agroresilience-africa",
      title: "AgroResilience Africa | Continental Crop Monitoring & AI Forecasting",
      description: "Edge-computed geospatial platform tracking crop health and forecasting yields across Africa using Digital Earth Africa's Open Data Cube (STAC API). Computes Sentinel-2 Enhanced Vegetation Index (EVI) with SCL cloud masking directly in Cloudflare Workers, with Workers AI yield narratives — grounded in Zambia's Mkushi Farm Block, Southern Province drought early-warning and SUA Tanzania field validation.",
      liveUrl: "https://agro-resilience-africa.pages.dev",
      github: "https://github.com/brytesika-AI/AgroResilience-Africa---Continental-Crop-Monitoring-AI-Forecasting-System",
      sector: "Agriculture & Health",
      techStack: ["Cloudflare Workers AI", "Digital Earth Africa STAC", "Sentinel-2 EVI", "React", "Leaflet", "Cloudflare KV"],
      status: "Prototype"
    },
    {
      id: "morupule-predictive",
      title: "Morupule Predictive Mining Intelligence",
      description: "Predictive scenario advisor for the Morupule coalfield. Forecasts coal yields, machinery duty cycles, and environmental compliance parameters using multivariate time-series models.",
      liveUrl: "https://morupule-predictive-intelligence.vercel.app/",
      github: "https://github.com/brytesika-AI/morupule-predictive-intelligence",
      sector: "Mining & Geology",
      techStack: ["Python", "pandas", "ARIMA", "Forecasting", "Streamlit"],
      status: "Prototype"
    },
    {
      id: "spectra",
      title: "SPECTRA.AI STB Digital Twin",
      description: "SORDI-inspired set-top-box (STB) fleet digital twin simulating a 98-smartcard cohort. 3D fault visualization and hardware fault injection (demod tuner, clock loop, thermal, CAS entitlement). Powered by Cloudflare Workers AI Llama 3.1.",
      liveUrl: "https://spectra-digital-twin.vercel.app",
      github: "https://github.com/brytesika-AI/digital-twin-media",
      sector: "Telco & IoT",
      techStack: ["Cloudflare Workers AI", "React 3D", "YOLO", "Synthetic Data", "FleetInsightsSpecialist"],
      status: "Prototype"
    },
    {
      id: "sentimentcommand",
      title: "SentimentCommand Election Intelligence",
      description: "Zambia 2026 AI election intelligence system. Implements a 5-Layer Decision Stack with 3 independent AI validation agents (Oracle, Strategis, Sentinex). Processes an 8.7M voter register with a 10 province breakdown.",
      liveUrl: "https://zambia-election-app.vercel.app",
      github: "https://github.com/brytesika-AI/Election-Tracker",
      sector: "Strategy & Politics",
      techStack: ["Next.js", "LangChain", "Multi-Agent System", "NLP", "Social APIs"],
      status: "Prototype"
    },
    {
      id: "geo-explorer-ai",
      title: "GeoExplorer AI Copper Prospectivity",
      description: "AI-driven geospatial copper prospectivity model mapping a 12,100-cell prediction grid in the Kalahari Copperbelt. Achieved a 0.903 ROC-AUC score using scikit-learn random forests and geological-rulebook scoring.",
      liveUrl: "https://geo-explorer-ai.bryte-sika.workers.dev",
      github: "https://github.com/brytesika-AI/geo-explorer-ai",
      sector: "Mining & Geology",
      techStack: ["Python", "scikit-learn", "GeoPandas", "Shapely", "Geospatial ML"],
      status: "Prototype"
    },
    {
      id: "abfagri",
      title: "abfAgri SADC Agricultural Intelligence",
      description: "Consequence-aware AI for SADC farmers. Integrates live SAFEX commodity prices, satellite field monitoring, AI-powered crop diagnosis, and Omnia product recommendations to address food security.",
      liveUrl: "https://abfagri.pages.dev",
      github: "https://github.com/brytesika-AI/abf_agriculture_intelligience",
      sector: "Agriculture & Health",
      techStack: ["React", "FastAPI", "SAFEX API", "Satellite Imagery API", "Llama 3.1"],
      status: "Prototype"
    },
    {
      id: "betcopilot-ai",
      title: "BetCopilot AI Sports Showcase",
      description: "Sports forecasting and predictive analytics dashboard. Renders match-outcome probabilities using local ML modeling engines.",
      liveUrl: "https://betcopilot-ai-showcase.pages.dev",
      github: "https://github.com/brytesika-AI/BetCopilot-AI",
      sector: "Strategy & Politics",
      techStack: ["React", "Vite", "Tailwind CSS", "Recharts", "ML Modeling"],
      status: "Prototype"
    },
    {
      id: "tiny-tamagotchi",
      title: "Tiny Tamagotchi MVP",
      description: "Gamified simulation showcase designed using strict spec-driven development. Features interactive micro-animations, local state persistence, and responsive controls.",
      liveUrl: "https://tiny-tamagotchi-mvp.pages.dev",
      github: "https://github.com/brytesika-AI/Tiny-Tamagotchi-MVP",
      sector: "Strategy & Politics",
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Jest"],
      status: "Prototype"
    },
    {
      id: "hustle-ai-platforms",
      title: "Hustle AI Platforms Suite",
      description: "Multi-tenant business intelligence dashboards (CX, Fraud, Inventory, Revenue, Risk, Workforce) optimized for side-hustle business owners to sync operations.",
      liveUrl: "https://hustle-revenue-intelligence.pages.dev",
      github: "https://github.com/brytesika-AI/hustle-ai-platforms",
      sector: "Retail & Strategy",
      techStack: ["React", "Vite", "Tailwind CSS", "Recharts", "Multi-Tenant"],
      status: "Prototype"
    },
    {
      id: "africare",
      title: "AfriCare Pan-African Health",
      description: "AI-powered health intelligence platform active across 15 African nations, covering 47,310 facilities and reaching 8.2M patients. Real-time clinic telemetry, outbreak detection, and 60-day resource forecasting.",
      liveUrl: "https://africare.pages.dev",
      github: "https://github.com/brytesika-AI/africare",
      sector: "Agriculture & Health",
      techStack: ["Cloudflare Workers AI", "Llama 3.1", "LangChain ReAct", "FastAPI", "MLflow", "FHIR/DHIS2"],
      status: "Prototype"
    },
    {
      id: "dischem",
      title: "Dis-Chem Omni-Channel Inventory & GeoAI",
      description: "Medallion-architecture data platform with real-time inventory prediction and GeoAI site-selection framework for Dis-Chem's FY2026 expansion using demographic density and store-location ROI forecasts.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI/Data-Engineering-and-Architecture-project-Dischem-Mockup-",
      sector: "Retail & Strategy",
      techStack: ["Medallion Architecture", "Python", "GeoPandas", "ML Scoring", "PMO"],
      status: "Prototype"
    },
    {
      id: "aisrf",
      title: "AI-SRF PhD Thesis Artifact",
      description: "A 9-agent AI governance system for strategic resilience in emerging markets. Features African-archetype personas (The Tracker, The Induna, The Auditor) across five iterative stages. Implements ROR metrics and GEPA/DSPy.",
      liveUrl: "https://ai-srf-dashboard.pages.dev",
      github: "https://github.com/brytesika-AI/1PhD-Thesis---AI-in-strategic-Decision-making",
      sector: "Strategy & Politics",
      techStack: ["Cloudflare Workers", "Cloudflare D1/KV", "DSPy/GEPA", "Groq", "FastAPI", "Python", "Streamlit"],
      status: "Prototype"
    },
    {
      id: "kaggriculture",
      title: "Kaggriculture Farming Simulation",
      description: "Autonomous multi-agent farming simulation modelling agricultural decision-making through cooperative and competitive AI agents — demonstrating agentic AI applied to food-security and climate-resilience challenges.",
      liveUrl: "https://kagriculture.vercel.app",
      github: "https://github.com/brytesika-AI/Kaggriculture",
      sector: "Agriculture & Health",
      techStack: ["Next.js", "Vercel", "Multi-Agent Simulation", "Agricultural AI", "Game Theory"],
      status: "Prototype"
    },
    {
      id: "geoai-aquaculture",
      title: "GeoAI Aquaculture Pond Detection",
      description: "ITU/FAO AI for Good GeoAI Challenge entry using satellite imagery and machine learning to identify and map aquaculture ponds at scale. Live interactive map application for geospatial visualization.",
      liveUrl: "https://app-six-nu-23.vercel.app",
      github: "https://github.com/brytesika-AI/GeoAI-Aquaculture-Pond-Identification-Challenge-by-FAO-and-ITU",
      sector: "Agriculture & Health",
      techStack: ["Satellite Imagery", "GeoAI", "Geospatial ML", "Next.js", "Vercel", "Interactive Mapping"],
      status: "Prototype"
    },
    {
      id: "mosaic",
      title: "MOSAIC Enterprise Architecture Cockpit",
      description: "Cloudflare-native multi-agent Enterprise Architecture decision board and governance cockpit. Implements Executive Dashboard, Decision Studio, TIME Portfolio, Tech Debt Register, and Risk Heatmap.",
      liveUrl: "https://mosaic.bryte-sika.workers.dev",
      github: "https://github.com/brytesika-AI/MOSAIC-Merchant-OS-Architecture-Investment-Cockpit-v3.0-",
      sector: "Retail & Strategy",
      techStack: ["Cloudflare Workers", "Cloudflare D1", "Next.js", "React", "Multi-Agent AI", "TOGAF", "TIME Portfolio"],
      status: "Prototype"
    },
    {
      id: "geospatial-analysis-minerals",
      title: "Geospatial Analysis of Minerals",
      description: "Spatial analytics pipeline for mineral deposits in SADC regions. Integrates multi-spectral GIS mapping and deposit risk scoring.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI/Geospatial-Analysis-of-Minerals",
      sector: "Mining & Geology",
      techStack: ["Python", "Streamlit", "GeoPandas", "Shapely", "GIS Mapping"],
      status: "Prototype"
    },
    {
      id: "critical-minerals-intelligence",
      title: "Critical Minerals Intelligence Africa",
      description: "Analytical supply chain risk-scoring dashboard for critical mineral deposits across SADC regions.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI/Critical-Minerals-Intelligience-Africa",
      sector: "Mining & Geology",
      techStack: ["Python", "Streamlit", "Pandas", "Risk Modeling"],
      status: "Prototype"
    },
    {
      id: "ai-srf-streamlit-app",
      title: "AI-SRF Streamlit Portal",
      description: "Python Streamlit deployment of the AI-Augmented Strategic Reasoning Framework (AI-SRF) for corporate consultants.",
      liveUrl: "#",
      github: "https://github.com/brytesika-AI/ai_srf_streamlit_app",
      sector: "Strategy & Politics",
      techStack: ["Python", "Streamlit", "LangChain", "Multi-Agent System"],
      status: "Prototype"
    },
    {
      id: "powerbi-fleet-mining",
      title: "Mining Power BI Fleet Analytics",
      description: "Developed Power BI-based fleet-management analytics for the mining industry, delivering operational visibility, vehicle telemetry, and predictive maintenance metrics.",
      liveUrl: "#",
      github: "#",
      sector: "Mining & Geology",
      techStack: ["Power BI", "Azure", "Mining Analytics", "Fleet Management"],
      status: "Prototype"
    },
    {
      id: "digital-strategy-coursebook",
      title: "Digital Strategy African Case Studies",
      description: "Authored 'Digital Strategy in the Era of AI' — a 12-case-study course book (Wharton-structured) across mining, media, and fintech, grounded in POPIA, King IV, and B-BBEE.",
      liveUrl: "#",
      github: "#",
      sector: "Strategy & Politics",
      techStack: ["Instructional Design", "African Regulatory Frameworks", "AI Governance"],
      status: "Prototype"
    }
  ],
  experience: [
    {
      role: "Founder & Principal — Independent Data & AI Consultant",
      company: "brytesika-AI (independent data & AI consultancy)",
      location: "Johannesburg, South Africa (remote, UK, US & Africa clients)",
      date: "2025 – Present",
      bullets: [
        "Data, analytics and AI engagements for clients in the UK and Africa, including Raffle House; ~10 production AI systems; 18+ public repositories at github.com/brytesika-AI.",
        "**[RAFFLE HOUSE]** Rebuilt the BigQuery warehouse alongside production: £23.9m all-time revenue, 1.38m orders, 81.7k subscriptions; a 49-test quality gate every morning matching source to the penny. Direct Meta, Klaviyo, Google Ads and GA4 feeds on Cloud Run with secrets in Secret Manager at no tool cost.",
        "**[MARKETING TRUTH]** Channel rules engine corrected 30% of buyers' channels: GA4 showed organic social at 34% of buyers; true figure was 2.7%. Recovered 10,400 email buyers filed as 'Unassigned'.",
        "**[MACHINE LEARNING]** Calibrated churn model (2.9× lift in riskiest 10%; held up on unseen month) sizing ~£49k a month likely to lapse; caught raw probabilities overstated more than four times. New-customer forecast back-tested at 16.5% error against 24% for baseline.",
        "**[REGULATED PLATFORMS]** Designed and delivered a zero-trust winner-verification and prize-claim portal for a UK prize-promotion client on Google Cloud (TypeScript, React, Fastify, Terraform, Cloud Run): Identity-Aware Proxy with role-based MLRO controls, ClamAV malware scanning, embedded e-signing, immutable audit log; 29 test suites, 344 tests.",
        "**[COMMERCIAL IMPACT]** Sized ~£56k a month in failed or unapproved payments; made paid efficiency VAT-correct; seven executive reports with scenario planner for price, retention and spend running for pennies a day."
      ]
    },
    {
      role: "Acting Principal Engineer & Lead, Data Platforms & Engineering",
      company: "MultiChoice Group (a Canal+ Company)",
      location: "Johannesburg, South Africa",
      date: "2025 – Present",
      bullets: [
        "Lead the enterprise data and AI capability for a ~20M-subscriber business across 46 markets — strategy, architecture, platform standards, governance, and the industrialisation of AI across markets; formal team lead with matrixed leadership across engineering, analytics, security and marketing; daily executive engagement with senior VP leadership on value and investment.",
        "**[EXECUTIVE ANALYTICS]** Designed and operate the executive analytics platform (Azure Data Lake → Fabric → Power BI, Databricks) steering a 14-million-device transformation programme across 46 markets — the daily insight update is the single source of truth senior VP leadership uses to steer remediation.",
        "**[PRODUCTION AI]** Designed and operate a five-agent classification pipeline that triages priority incidents automatically, governed under a written lifecycle; plus a 12-category MECE AI taxonomy that isolated a contact-centre surge's root cause across 94,490 contacts (89.8% resolved to account level).",
        "**[GOVERNANCE]** Authored the Build→Secure→Evaluate→Ship responsible-AI standard applied across all AI and data work; ran a portfolio-wide audit surfacing and remediating four critical findings.",
        "**[OPERATIONS INSIGHTS]** Established the executive operations reporting VP-level reviews run on: E16 entitlement-error analysis, E36 monitoring, signal-loss events, decoder performance, customer-impact assessments and regional trends, moving interventions from anecdote to evidence-based prioritisation.",
        "**[ROOT-CAUSE ANALYTICS]** One framework joining call-centre data, device telemetry, engineering logs and customer behaviour, so a spike in calls traces to the device fault, region and segment behind it; replaced manual investigation and enabled detection before customers call.",
        "**[ARCHITECTURE]** Led design and evaluation of the future-state data and AI architecture across Microsoft Fabric, Azure AI, AWS (S3, Glue, Athena, Bedrock) and Power BI, with a cloud-native roadmap for enterprise AI adoption.",
        "Selected for the **MultiChoice Executive Head Training Program** (April 2024).",
        "**[ARTIFICIAL INTELLIGENCE]** Architected and deployed a production GenAI ensemble (Gemini 2.5 Flash + Qwen2.5-7B) processing 10K+ daily call-centre interactions aligned to the Customer, Hardware, Account, Programming (CHAP) framework, achieving a ~92% error reduction.",
        "**[ARTIFICIAL INTELLIGENCE]** Built a real-time AI churn-intelligence pipeline on Databricks converting voice logs into Churn Risk and CSAT metrics, enabling proactive churn intervention and revenue protection.",
        "**[ARTIFICIAL INTELLIGENCE]** Engineered a multimodal AI video-analytics pipeline (Gemini 2.5 Flash, AzureML, JSON-schema guards, Azure Blob) automating advert detection for the Addressable TV field trial.",
        "**[ARTIFICIAL INTELLIGENCE]** Deployed a local 5-agent call classifier on Llama3.1 via Ollama, processing 106,761 call records end-to-end to establish a privacy-preserving, on-prem classification capability.",
        "**[EXECUTIVE ANALYTICS & BI]** Reframed DStv Stream as a ~9x growth opportunity by programmatically engineering a 13-slide executive report from ~12.89M active devices, correcting a material 17x -> ~9x data error.",
        "**[EXECUTIVE ANALYTICS & BI]** Led strategic technical-debt transformation: quantified 2,400+ issues (58% unresolved >1 year, ~700 launch-critical), developing Power BI backlog categorisation dashboards and securing executive sponsorship.",
        "**[EXECUTIVE ANALYTICS & BI]** Established enterprise KPI definitions and data-contract governance (T+1 SLAs, >=99% completeness checks) for cross-platform reporting across Databricks and Amplitude, and built a real-time PMO synergy dashboard for the MultiChoice–Canal+ integration."
      ]
    },
    {
      role: "Senior Engineer: Infield Insights (Engineering Analytical)",
      company: "MultiChoice Group (a Canal+ Company)",
      location: "Johannesburg, South Africa",
      date: "2019 – 2025",
      bullets: [
        "Built and owned the subscriber-telemetry, secure-core, and entitlement analytics estate.",
        "**[AI SEGMENTATION]** Classified 489,425 connected smartcards from decoder telemetry into four validated activation cohorts (298,772 activatable), surviving three independent validation tests and adopted cross-border with Canal+; extended by proxy modelling to the ~5.5M unconnected base.",
        "**[RISK REDUCTION]** Led Secure Core integrity analytics cutting a critical device-integrity exposure from 52% to under 1% of fleet; forensic analytics isolated a fault affecting ~1.6M devices and guided a fix that resolved ~1.4M.",
        "**[TELEMETRY & DATA ENGINEERING]** Governed the safe shipment of 4.5M devices, enabling ~R710M in projected cost savings by building real-time log-ingestion and exception-monitoring pipelines that detected kernel failures across 27M+ endpoints, enforcing a 'No-Go' on Firmware Build B15.2.",
        "**[TELEMETRY & DATA ENGINEERING]** Built a multi-terabyte parallel telemetry pipeline (ProcessPoolExecutor 32 workers + ThreadPoolExecutor 50 threads) to parse Azure Blob logs and surface ~50% decoder failure rates fleet-wide; engineered a distributed PySpark log-intelligence platform (pandas UDFs, Apache Arrow vectorisation).",
        "**[TELEMETRY & DATA ENGINEERING]** Authored a fleet-wide forensic RCA for the Explora 3B reboot crisis (~80% reboot loop): parsed ~72K lines of raw Irdeto IMW logs, isolated tuner BER spikes and OTA scheduler Unix epoch bugs, and delivered a 6-item prioritized remediation plan.",
        "**[COST OPTIMISATION]** Led IoT system refactoring and cloud cost optimisation, saving ~ZAR30M annually by implementing a data-archive lifecycle leveraging AWS S3 and Azure Data Lake Gen2 storage.",
        "**[PERFORMANCE DASHBOARDS]** Designed and deployed cloud-based performance dashboards (Power BI, Azure Synapse, AWS Kinesis, Metrics Advisor, SageMaker) tracking IoT data, boosting CSat by 20% and reducing service calls by 15%.",
        "**[REAL-TIME PIPELINES]** Architected real-time data pipelines (Azure Stream Analytics, AWS Kinesis) and Azure Metrics Advisor anomaly detection for proactive identification of issues (missing assets, E48s, E16s).",
        "**[CLOUD MIGRATION]** Collaborated on the Showmax streaming-app migration from AWS infrastructure to NBCUniversal's Peacock platform.",
        "**[CONVERSATIONAL AI]** Created an Engineers Support Bot using GPT-4 and OpenAI Studio and led rollout of Confluence + LLM knowledge-management, reducing resolution times."
      ]
    },
    {
      role: "Senior Analytics Lead, Group Analytics (2015–2019) · Senior Data Analyst (2014–2015)",
      company: "MultiChoice Group",
      location: "Johannesburg, South Africa",
      date: "Jan 2014 – 2019",
      bullets: [
        "Progressive analytics leadership from analyst to group analytics lead — group-wide subscriber, sales and marketing analytics; built the segmentation and reporting foundations the enterprise now runs on.",
        "**[RETENTION STRATEGY]** Cohort and behavioural analyses showing PVR customers had ~12.4% higher stickiness and on-demand services increased activity by ~6.4% for Premium subscribers.",
        "**[PREDICTIVE MODELLING]** Pioneered churn-prediction models using SAS, RapidMiner, and Python, improving marketing effectiveness by 2% and reducing customer churn by 7%.",
        "**[CROSS-BORDER ANALYTICS]** Built SSIS/Spark data pipelines and Power BI reports supporting decision-making across African markets; maintained 99.5% data availability with automated data-quality checks; implemented Data Vault governance."
      ]
    },
    {
      role: "Sessional Consultant — Digital Business",
      company: "Wits Business School, University of the Witwatersrand",
      location: "Johannesburg, South Africa",
      date: "Oct 2024 – Jan 2025",
      bullets: [
        "Collaborated with senior professors to develop digital business case studies, analysing real-world challenges and contributing to curriculum advancement in data strategy, cloud computing, big data analytics, and AI."
      ]
    },
    {
      role: "BI Operations Lead",
      company: "UTi Worldwide",
      location: "Johannesburg, South Africa",
      date: "2012 – 2014",
      bullets: [
        "Led a global team to design, develop, and manage a Microsoft BI-based enterprise data warehouse and reporting suite for logistics operations; piloted a Hadoop-based data warehouse."
      ]
    },
    {
      role: "BI Consultant",
      company: "Standard Bank Group",
      location: "Johannesburg, South Africa",
      date: "2011 – 2012",
      bullets: [
        "ETL and reporting in regulated financial services."
      ]
    },
    {
      role: "Junior Lecturer",
      company: "Monash University",
      location: "South Africa",
      date: "2009 – 2010",
      bullets: [
        "Teaching and research in computing and AI."
      ]
    }
  ],
  education: [
    {
      degree: "PhD Candidate — Ethical & Responsible AI for Strategic Decision-Making",
      institution: "University of Johannesburg, College of Business & Economics",
      date: "2025 – Present",
      details: "Designing AI-SRF — an agentic AI governance framework for strategic resilience in emerging markets. Specified 22 functional requirements with safety constraints and a layered Sensing/Reasoning/Alignment/Self-Learning architecture. Built a nine-agent system with African-archetype personas (The Tracker, The Induna, The Auditor) across five iterative stages (Sense & Frame, Analyse & Understand, Ideate & Innovate, Evaluate & Decide, Act & Learn). Defined Return on Resilience (ROR) metrics, Digital Gauntlet, Silicon Sampling and GEPA/DSPy self-learning loop. ~26,000-word PhD proposal through supervisor review, arXiv preprint published, and a Design-Science journal article prepared for a top-tier IS venue."
    },
    {
      degree: "Master of Management, Digital Business (MMgt)",
      institution: "Wits Business School, University of the Witwatersrand",
      date: "2021 – 2023",
      details: "Coursework: Digital Business Fundamentals, Strategy for a Digital Age, Applied Big Data Analytics, Digital Transformation & Change Management, Innovation & Entrepreneurship, Fintech, Digital Marketing, e-Government. Thesis: Quantified the relationship between digitalisation and GDP in Botswana via multivariate time-series and OLS regression (R² = 0.995) using Python and Power BI (ARIMA modelling, Granger causality, correlation analysis, regression techniques)."
    },
    {
      degree: "BSc Honours, Computing",
      institution: "Monash University",
      date: "2009",
      details: "Specialized in software engineering, distributed systems, and computer science foundations."
    },
    {
      degree: "BSc, Computer Science",
      institution: "Copperbelt University (Zambia)",
      date: "2006",
      details: "Foundation degree in Computer Science."
    }
  ],
  certifications: [
    {
      category: "Professional Certifications (2026)",
      items: [
        "AWS Certified AI Business Strategist (Oct 2026)",
        "Google Cloud Professional Data Engineer (Sept 2026)",
        "Microsoft Certified Azure Data Engineer Associate (DP-203)",
        "Microsoft Certified Fabric Analytics Engineer Associate (DP-600)",
        "Microsoft Certified Power BI Data Analyst Associate (PL-300)",
        "Oracle Cloud Infrastructure Generative AI Professional",
        "Anthropic — Claude API, MCP, Agent Skills",
        "In progress: Google Professional Agentic AI Architect (from Dec 2026); GCP Professional Cloud Architect; AWS Data Engineer; AWS Generative AI Developer Professional"
      ]
    },
    {
      category: "AI, Agents & Responsible AI",
      items: [
        "Google Cloud AI-agent path — Agent Development Kit (ADK), A2A protocol, Model Context Protocol (MCP), Agent Engine, multi-agent orchestration",
        "Google Responsible AI series — Fairness & Bias; Interpretability & Transparency; Privacy & Safety",
        "MLOps for Generative AI (Google Cloud)",
        "Google Skills Diamond League — 28,700+ points, 45+ badges",
        "IBM Applied AI Engineer Professional Certificate"
      ]
    },
    {
      category: "Anthropic (2026)",
      items: [
        "Claude with Google Cloud Vertex AI",
        "Model Context Protocol — Advanced Topics",
        "Building with the Claude API",
        "Introduction to Agent Skills",
        "AI Fluency: Framework & Foundations"
      ]
    },
    {
      category: "Product & Business Strategy",
      items: [
        "McKinsey Product Academy 2023 Alumni",
        "Product Analytics Certification"
      ]
    },
    {
      category: "In Progress",
      items: [
        "Google Professional Agentic AI Architect (programme from 1 Dec 2026)",
        "Google Cloud Professional Cloud Architect",
        "AWS Data Engineer Associate",
        "AWS Generative AI Developer Professional",
        "Full transcripts: credly.com/users/bright-sikazwe"
      ]
    }
  ],
  technicalExpertise: [
    {
      category: "Languages & Query",
      skills: ["SQL (BigQuery, Databricks SQL, T-SQL)", "Python (pandas, scikit-learn, NumPy, PyTorch)", "JavaScript / TypeScript", "R", "LaTeX"]
    },
    {
      category: "Data & Cloud Platforms",
      skills: ["Google BigQuery", "Databricks / Spark", "Azure (Data Lake, Fabric, Synapse, ML, Data Factory, Stream Analytics)", "AWS (Kinesis, S3, SageMaker, Redshift)", "Cloudflare (Workers, D1, KV, Pages)", "Medallion/Lakehouse & Star-Schema Architecture"]
    },
    {
      category: "Growth & Marketing Analytics",
      skills: ["GA4", "Meta Marketing API", "Google Ads Connectors", "Cohort LTV", "CAC & Payback", "Survival / Churn Curves", "Attribution", "Scenario Modelling", "Reconciliation Testing"]
    },
    {
      category: "Generative AI & Agents",
      skills: ["Claude API", "Gemini 2.5 Flash", "Qwen2.5-7B", "Llama3 (Ollama)", "GPT-4/4o Vision", "Groq", "Model Context Protocol (MCP)", "A2A", "Google ADK", "LangChain", "CrewAI", "DSPy/GEPA", "Multi-Agent Architecture", "RAG Systems", "Multimodal Video AI"]
    },
    {
      category: "Analytics & BI",
      skills: ["Power BI (DAX, Semantic Models)", "Executive Dashboards", "Tableau", "Amplitude", "SAS", "RapidMiner", "MECE Frameworks"]
    },
    {
      category: "ML & Data Science",
      skills: ["scikit-learn", "PyTorch", "XGBoost", "Random Forest", "Forecasting (ARIMA)", "Anomaly Detection", "Spatial ML (GeoPandas, Shapely)", "NLP Sentiment Analysis", "Churn Modelling", "Multivariate OLS Regression"]
    },
    {
      category: "Telemetry & Forensic Engineering",
      skills: ["Parallel Log Mining (ProcessPoolExecutor, ThreadPoolExecutor)", "Irdeto IMW Log Forensics", "IoT Fleet Telemetry", "Firmware Risk Governance", "Azure Blob SDK"]
    },
    {
      category: "Governance, Security & Collaboration",
      skills: ["Responsible AI (Build→Secure→Evaluate→Ship)", "IAM & Least-Privilege", "Secret Manager", "PII Protection", "POPIA Compliance", "Data-Validity Registers", "Data Contracts", "MLOps & Drift Detection", "King IV"]
    }
  ],
  africanContext: [
    "Acting Principal Engineer & Lead, Data Platforms & Engineering at MultiChoice Group (a Canal+ company) — a ~20M-subscriber business across 46 markets. Selected for the MultiChoice Executive Head Training Program.",
    "Executive analytics platform steering a 14-million-device transformation programme across 46 markets; Secure Core analytics cut a critical device-integrity exposure from 52% to under 1% of fleet.",
    "Governed safe shipment of 4.5M devices enabling ~R710M in projected technology cost savings; authored a fleet-wide forensic RCA for the Explora 3B reboot crisis across ~72,000 lines of raw Irdeto IMW debug logs.",
    "Pan-African deployment footprint: MultiChoice (46 markets), AfriCare (15 nations), abfAgri & AgroResilience Africa (SADC crop intelligence), Merchant Gameboard (South African informal-merchant fintech), SentimentCommand (Zambia 2026 election), Morupule predictive intelligence (Botswana).",
    "Designed AI for African infrastructure constraints: load-shedding resilience, intermittent edge connectivity, varied device capacities, and SADC regulatory spaces (POPIA, ECZ compliance Zambia, BoZ financial standards, Botswana/SA mining rules).",
    "AI applied to SADC's defining challenges: healthcare access (AfriCare), food security (abfAgri, AgroResilience), financial inclusion (Merchant Gameboard, Fintech platform), mineral sovereignty (GeoExplorer), electoral integrity (SentimentCommand), and digital education (Wits Business School coursebook)."
  ],
  research: [
    "Sikazwe B. (2025–Present). AI-Augmented Strategic Reasoning Framework (AI-SRF): Ethical and Responsible Agentic AI for Strategic Decision-Making in Emerging Markets. University of Johannesburg (PhD). Preprint published on arXiv.",
    "Agentic AI Workforce Design for SMEs in Emerging Markets — Design Science Research methodology, under preparation.",
    "Digitalisation and GDP Growth: A Multivariate Time Series Analysis (Botswana case study) — Master's thesis, Wits Business School, OLS R²=0.995, Python + Power BI (ARIMA, Granger causality, correlation analysis, regression techniques).",
    "Digital Strategy in the Era of AI — Authored a 12-case-study course book (Wharton-structured) across mining, media and fintech, grounded in POPIA, King IV and B-BBEE."
  ],
  hobbies: [
    "Reading academic literature in AI safety, multi-agent frameworks, evolutionary economics, and strategic resilience — directly informs my PhD research at UJ.",
    "Tinkering with serverless edge runtimes, custom embedding vector pipelines, local LLMs (Ollama), and home-automation IoT.",
    "Mentoring: Monash University IT students through the 2026 Alumni to Student Mentoring Program; peer support in Google Cloud's Professional Cloud Architect certification cohort; data scientists and engineering students through African AI hackathons and capability-building programmes.",
    "Exploring high-altitude hiking, distance running, and authoring emerging-tech articles and digital business case studies."
  ],
  linkedinPosts: [
    {
      title: "Google Agentic AI & ADK Principles Certification",
      date: "May 2026",
      topic: "Agentic AI & Google ADK",
      summary: "Completed Google Cloud's 'Engineer AI Agents with Agent Development Kit (ADK)' certification. Key takeaway: building production AI agents requires moving away from monolithic, brittle prompting towards code-first modular systems — decoupling reasoning (the LLM planner) from execution (registered tools and skills) for predictable, auditable enterprise behaviour.",
      url: "https://www.linkedin.com/in/brytesika/"
    },
    {
      title: "Spec-Driven Development: Tiny Tamagotchi MVP",
      date: "May 2026",
      topic: "Spec-Driven AI Development",
      summary: "Tested spec-driven development by building 'Tiny Tamagotchi MVP' — writing precise markdown specifications first, then letting coding agents generate a modular, local-storage-persisted React pet simulation complete with Jest unit tests and GitHub Actions CI. Code is live on my GitHub (github.com/brytesika-AI).",
      url: "https://github.com/brytesika-AI"
    },
    {
      title: "PhD Research: AI-SRF & Return on Resilience (ROR)",
      date: "April 2026",
      topic: "PhD Research & Strategic AI",
      summary: "Traditional ROI metrics fail for enterprise AI in emerging markets because they ignore infrastructural shocks (load-shedding, network volatility). My UJ PhD presents the AI-SRF framework — a 9-agent system evaluating organisational Return on Resilience (ROR) using agentic simulations, bridging academic multi-agent theory with real-world enterprise strategy. arXiv preprint published.",
      url: "https://www.linkedin.com/in/brytesika/"
    },
    {
      title: "Behind the Screens: Explora 3B Reboot Loop Forensics",
      date: "March 2026",
      topic: "Log Forensics & Telemetry",
      summary: "Isolated a fleet-wide reboot loop crisis on Explora 3B satellite decoders: parsed ~72,000 lines of raw Irdeto IMW logs and a 674-row telemetry export, isolating three reinforcing layers — Si2183 tuner BER spikes (~1,800x median), OTA scheduler computing against 1970 Unix epoch, and a synchronised 58%→80% fleet spike. Delivered a 6-item P1/P2 remediation plan.",
      url: "https://www.linkedin.com/in/brytesika/"
    },
    {
      title: "Governing Safe Shipment of 4.5M Devices: ~R710M Cost Savings",
      date: "Feb 2026",
      topic: "Telemetry Governance & Risk",
      summary: "During the Home Ultra VIP firmware trial, built real-time log-ingestion and exception-monitoring pipelines detecting kernel-level failures across 27M+ endpoints. The evidence surfaced led to a data-driven 'No-Go' on Firmware Build B15.2, governing the safe shipment of 4.5M devices and enabling ~R710M in projected technology cost savings.",
      url: "https://www.linkedin.com/in/brytesika/"
    }
  ]
};
