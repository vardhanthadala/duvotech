import type { ImageMetadata } from "astro";

import cloudwaveLogo from "@/assets/images/dexze-cloudwave.webp";
import tekadroitLogo from "@/assets/images/dexze-tekadroit.webp";
import rolvatechLogo from "@/assets/images/dexze-rolvatech.webp";
import sreehisoftLogo from "@/assets/images/dexze-sreehisoft.webp";
import safeavenLogo from "@/assets/images/dexze-safeaven.webp";
import hesedLogo from "@/assets/images/dexze-hesed.webp";
import btsLogo from "@/assets/images/dexze-bts.webp";
import aistargateLogo from "@/assets/images/dexze-aistargate.webp";
import surtechLogo from "@/assets/images/dexze-surtech.webp";

import officeImg1 from "@/assets/images/office-img-1.webp";
import featureVettingImg from "@/assets/images/feature-vetting.webp";
import featurePodsImg from "@/assets/images/feature-pods.webp";
import featureDeliveryImg from "@/assets/images/feature-delivery.webp";
import teamStaffingSplitImg from "@/assets/images/team-staffing-split.webp";
import serviceStaffAugImg from "@/assets/images/service-staff-augmentation.webp";
import serviceDirectHireImg from "@/assets/images/service-direct-hire.webp";
import serviceHiringPodsImg from "@/assets/images/service-hiring-pods.webp";
import servicesHeroImg from "@/assets/images/services-hero.webp";

import clientImg1 from "@/assets/images/client-img-1.webp";
import clientImg2 from "@/assets/images/client-img-2.webp";
import clientImg3 from "@/assets/images/client-img-3.webp";
import clientImg4 from "@/assets/images/client-img-4.webp";

import authorImg1 from "@/assets/images/author-1.webp";
import authorImg2 from "@/assets/images/author-2.webp";
import authorImg3 from "@/assets/images/author-3.webp";
import authorImg4 from "@/assets/images/author-4.webp";
import authorImg5 from "@/assets/images/author-5.webp";

import blogImg1 from "@/assets/images/blog-img-1.webp";
import blogImg2 from "@/assets/images/blog-img-2.webp";
import blogImg3 from "@/assets/images/blog-img-3.webp";
import blogImg4 from "@/assets/images/blog-img-4.webp";
import blogImg5 from "@/assets/images/blog-img-5.webp";
import blogImg6 from "@/assets/images/blog-img-6.webp";

import memberImg1 from "@/assets/images/member-1.webp";
import memberImg2 from "@/assets/images/member-2.webp";
import memberImg3 from "@/assets/images/member-3.webp";
import memberImg4 from "@/assets/images/member-4.webp";
import memberImg5 from "@/assets/images/member-5.webp";
import memberImg6 from "@/assets/images/member-6.webp";
import memberImg7 from "@/assets/images/member-7.webp";
import memberImg8 from "@/assets/images/member-8.webp";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  authorImage: ImageMetadata;
  image: ImageMetadata;
  intro: string;
  sectionOneTitle: string;
  sectionOneBody: string;
  sectionTwoTitle: string;
  benefits: { title: string; text: string }[];
  closingParagraphs: string[];
}

export interface CareerOpening {
  slug: string;
  title: string;
  type: string;
  location: string;
  vacancies: string;
  salary: string;
  intro: string;
  responsibilities: string[];
  requirements: string[];
  offers: string[];
}

export const clientLogos: { src: ImageMetadata; alt: string }[] = [
  { src: cloudwaveLogo, alt: "Cloudwave AI" },
  { src: tekadroitLogo, alt: "Tekadroit" },
  { src: rolvatechLogo, alt: "Rolvatech" },
  { src: sreehisoftLogo, alt: "Sreehisoft" },
  { src: safeavenLogo, alt: "Safeaven" },
  { src: hesedLogo, alt: "Hesed Solutions" },
  { src: btsLogo, alt: "BTS Singapore" },
  { src: aistargateLogo, alt: "AI Stargate Tech" },
  { src: surtechLogo, alt: "Surtech" },
];

export const homeData = {
  banner: {
    title: "Scaling Top Tech Talent, <br> **Powering Your IT Delivery.**",
    content:
      "Great engineering teams power business velocity. Finding pre-vetted software, cloud, and data talent shouldn't slow down your roadmap or overload internal hiring teams.",
    image: teamStaffingSplitImg,
    button: {
      enable: true,
      label: "Hire Talent Now",
      link: "/contact",
    },
  },
  servicesPreview: {
    title: "Strategic IT Staffing & <br> Managed Technology Services",
    items: [
      {
        icon: "service-1" as const,
        title: "IT Staff Augmentation",
        description:
          "Deploy vetted software engineers, cloud architects, QA automation leads, and DevOps specialists into your sprints fast.",
        link: "/services",
      },
      {
        icon: "service-2" as const,
        title: "Direct Hire & Tech Search",
        description:
          "Place high-impact full-time engineers and IT leaders rigorously screened for stack depth, ownership, and team fit.",
        link: "/services",
      },
      {
        icon: "service-3" as const,
        title: "Managed IT Services",
        description:
          "Scale cloud infrastructure, application modernization, and 24/7 operational support with dedicated delivery squads.",
        link: "/services",
      },
    ],
  },
  features: {
    title: "Hire Vetted Tech Talent,<br> **Scale Delivery Faster**",
    description:
      "Our IT staffing and delivery solutions adapt to your stack, sprint cadence, and enterprise workforce roadmap.",
    items: [
      {
        id: 0,
        icon: "FaUserCheck",
        image: featureVettingImg,
        metricLabel: "Shortlist SLA",
        metricValue: "72h",
        title: "Precision Tech Vetting",
        cardCaption:
          "Every engineer passes live coding, architecture review, and domain screening before you interview.",
        description:
          "Receive curated shortlists in 72 hours—candidates evaluated hands-on by senior engineers across real production scenarios.",
      },
      {
        id: 1,
        icon: "FaUsers",
        image: featurePodsImg,
        metricLabel: "Talent Retention",
        metricValue: "94%",
        title: "Dedicated Talent Pods",
        cardCaption:
          "Retain up to 94% of placed contractors across multi-quarter product and enterprise IT roadmaps.",
        description:
          "Ramp individual contract specialists or cross-functional engineering squads that integrate directly with your leads and tools.",
      },
      {
        id: 2,
        icon: "FaLayerGroup",
        image: featureDeliveryImg,
        metricLabel: "SLA Accountability",
        metricValue: "100%",
        title: "End-to-End IT Delivery",
        cardCaption:
          "Seamless W-2/1099 onboarding, global payroll compliance, and managed SLA accountability worldwide.",
        description:
          "Pair flexible IT staffing with full-cycle cloud, DevOps, and enterprise IT services backed by compliant global payroll and onboarding.",
      },
    ],
  },
  aboutSplit: {
    title: "Trusted Partners in Building **High-Impact Tech Teams**",
    paragraphs: [
      "DuvoTek is a specialized IT staffing and technology services partner trusted by high-growth startups and enterprise CIOs.",
      "With a global recruiting bench and senior technical assessors, we deliver vetted IT contractors, full-time engineering hires, and managed IT delivery teams.",
    ],
    image: teamStaffingSplitImg,
    button: {
      label: "Learn More",
      link: "/about",
    },
  },
  blogSection: {
    title: "Stay Ahead of the Market: <br> **Insights on IT Staffing & Tech**",
    subtitle:
      "Explore our latest hiring playbooks, compensation benchmarks, and IT delivery guides.",
  },
};

export const testimonialsData = {
  title: "Trusted by Hiring Leaders",
  subtitle:
    "See what VPs of Engineering and CIOs say about our IT staffing speed, candidate quality, and managed technology services.",
  items: [
    {
      quote:
        "DuvoTek placed three senior React and Node.js engineers into our Bengaluru and US product squads within eight days. Every shortlisted developer cleared our architecture round on the first attempt.",
      name: "Arjun Mehta",
      role: "VP of Engineering, Cloudwave AI",
      image: clientImg1,
    },
    {
      quote:
        "Scaling our cloud migration required AWS, Kubernetes, and Terraform specialists we couldn't hire locally in time. DuvoTek staffed our entire cloud pod smoothly without delaying a single sprint.",
      name: "Priya Nair",
      role: "CTO, Rolvatech Systems",
      image: clientImg2,
    },
    {
      quote:
        "Unlike high-volume staffing agencies, DuvoTek truly vets engineering depth. Their direct-hire and contract-to-hire search filled critical Data and QA automation leads in under two weeks.",
      name: "Vikramaditya Rao",
      role: "Head of IT Delivery, Hesed Solutions",
      image: clientImg3,
    },
    {
      quote:
        "We partner with DuvoTek for both contract IT augmentation and managed DevOps workflows. Their engineers onboard rapidly, own deliverables end to end, and collaborate seamlessly across time zones.",
      name: "Ananya Sharma",
      role: "Director of Engineering, Safeaven",
      image: clientImg2,
    },
    {
      quote:
        "Working with DuvoTek cut our technical hiring cycle in half. Receiving pre-vetted, sprint-ready shortlists saved our engineering managers dozens of interview hours every quarter.",
      name: "Karthik Subramanian",
      role: "CIO, Surtech Systems",
      image: clientImg1,
    },
    {
      quote:
        "DuvoTek helped us replace fragmented vendor contracts with a reliable IT staffing bench and 24/7 cloud support squad, keeping enterprise product releases predictable.",
      name: "Rohan Deshmukh",
      role: "VP of IT Operations, Tekadroit",
      image: clientImg3,
    },
  ],
};

export const ctaData = {
  title: "Build Your Tech Team, Accelerate Your Roadmap",
  description:
    "Partner with our IT staffing specialists and delivery architects to hire vetted engineers or launch a dedicated IT squad in days.",
  buttonLabel: "Get Started Now",
  buttonLink: "/contact",
};

export const aboutData = {
  hero: {
    title: "DuvoTek Talent: Powering Your **IT Workforce**",
    description:
      "At DuvoTek, we connect ambitious enterprises with vetted software engineers, cloud specialists, and managed IT delivery teams.",
    image: teamStaffingSplitImg,
    button: {
      label: "Explore Open Roles",
      link: "/career",
    },
  },
  stats: [
    { value: "2020", label: "FOUNDED IN" },
    { value: "150+ Clients", label: "ENTERPRISE PARTNERS" },
    { value: "Hyderabad", label: "HEADQUARTERS" },
  ],
  story: {
    title: "Transforming How Teams <br> Hire & Scale IT",
    paragraphs: [
      "At DuvoTek, we believe technology roadmaps succeed or stall on the strength of the people building them. Traditional staffing agencies flood hiring managers with unvetted resumes, wasting valuable engineering hours.",
      "Founded in 2020 in Hyderabad, DuvoTek combines deep technical recruiting networks with hands-on engineering evaluation. Whether you need contract staff augmentation for an urgent cloud launch, permanent direct-hire specialists, or managed IT services across application support and DevOps, we deliver talent that performs from week one.",
    ],
  },
  coreValues: {
    title: "Our Core Values",
    subtitle:
      "Effective IT staffing and technology delivery demand technical rigor, transparency, and true partnership.",
    items: [
      {
        title: "Precision Vetting",
        description:
          "Every candidate is assessed by practicing engineers and domain leads for architecture depth, code quality, and communication before reaching your inbox.",
      },
      {
        title: "Speed Without Compromise",
        description:
          "Our curated active bench and global talent pipelines deliver interview-ready shortlists within 72 hours while maintaining a high hiring bar.",
      },
      {
        title: "Flexible Engagement",
        description:
          "Scale effortlessly across contract, contract-to-hire, direct placement, and managed IT service models tailored to shifting budget and project cycles.",
      },
      {
        title: "Long-Term Retention",
        description:
          "We stay engaged well beyond placement day with structured onboarding check-ins, consultant support, and workforce planning.",
      },
    ],
  },
  team: {
    title: "Leadership Driving IT Staffing & Technology Delivery",
    subtitle:
      "Technical recruiters, engineering assessors, and IT delivery directors focused on your workforce outcomes.",
    members: [
      { name: "Guy Hawkins", role: "Co-Founder & CEO", image: memberImg1 },
      { name: "Leslie Alexander", role: "Co-Founder & CTO", image: memberImg2 },
      { name: "Marvin McKinney", role: "VP of IT Staffing", image: memberImg3 },
      { name: "Courtney Henry", role: "Head of Client Delivery", image: memberImg4 },
      { name: "Cameron Williamson", role: "Principal Tech Assessor", image: memberImg5 },
      { name: "Dianne Russell", role: "Lead Technical Recruiter", image: memberImg6 },
      { name: "Theresa Webb", role: "Cloud & DevOps Practice Lead", image: memberImg7 },
      { name: "Kathryn Murphy", role: "Talent Operations Manager", image: memberImg8 },
    ],
  },
};

export const servicesData = {
  hero: {
    eyebrow: "IT Staffing Services",
    title: "Precision IT Staffing <br> **Built for Engineering Velocity**",
    description:
      "Access pre-vetted software engineers, cloud architects, QA specialists, and technical leaders ready to embed directly into your sprints across contract, contract-to-hire, and direct placement models.",
    image: servicesHeroImg,
    buttonLabel: "Request Talent Now",
    buttonLink: "/contact",
    secondaryButtonLabel: "Explore Hiring Models",
    secondaryButtonLink: "#staffing-models",
    specialties: [
      {
        label: "Full-Stack & Web",
        roles: "TypeScript, React, Next.js, Node.js, Python, Go, Java",
        fit: "Contract, Contract-to-Hire & Direct Hire · 72h Shortlist",
      },
      {
        label: "Cloud & DevOps",
        roles: "AWS, Azure, GCP, Kubernetes, Terraform, CI/CD, SRE",
        fit: "Senior Cloud & Infrastructure Engineers · India, USA, UK, AU",
      },
      {
        label: "Data & AI / ML",
        roles: "Data Pipelines, Databricks, Snowflake, MLOps, LLM Engineering",
        fit: "Vetted Specialists & Dedicated Pods · Fast Ramp",
      },
      {
        label: "QA & Automation",
        roles: "Playwright, Cypress, Selenium, API & Load Testing Leads",
        fit: "Contract QA Specialists & Embedded Test Pods · 72h Shortlist",
      },
      {
        label: "Enterprise & Tech Leads",
        roles: "Staff Engineers, Principal Architects, Engineering Managers, SAP/ERP",
        fit: "Executive Direct Search & Replacement Guarantee",
      },
    ],
  },
  testimonialsSubtitle:
    "See what VPs of Engineering and CIOs say about our IT staffing speed, technical vetting, and long-term talent retention.",
  services: [
    {
      id: "staff-augmentation",
      title: "IT Staff Augmentation",
      summary: "Contract engineers & specialists ready in 72 hours",
      image: serviceStaffAugImg,
      reversed: false,
      paragraphs: [
        "Bridge urgent skill gaps and accelerate product releases with pre-vetted contract engineers across Full-Stack, Backend, Frontend, Mobile, Cloud/DevOps, Data Engineering, AI/ML, and QA Automation.",
        "DuvoTek handles live technical screening, reference verification, compliant payroll, and rapid onboarding—delivering tailored shortlists in 72 hours so your engineering leaders spend time shipping instead of sorting resumes.",
      ],
      buttonLabel: "Hire Contract Talent",
      buttonLink: "/contact",
    },
    {
      id: "direct-hire",
      title: "Direct Hire & Tech Search",
      summary: "Permanent Staff engineers, architects & tech leadership",
      image: serviceDirectHireImg,
      reversed: true,
      paragraphs: [
        "Secure permanent engineering talent built to grow with your company, from Senior and Staff Software Engineers to Principal Architects, Engineering Managers, VPs of Engineering, and CTO/CIO leadership.",
        "Our technical recruiters map passive talent networks and evaluate system design mastery, communication, and long-term retention fit—backed by our straightforward placement replacement guarantee.",
      ],
      buttonLabel: "Start a Direct-Hire Search",
      buttonLink: "/contact",
    },
    {
      id: "dedicated-pods",
      title: "Contract-to-Hire & Dedicated Pods",
      summary: "Multi-role engineering squads & conversion flexibility",
      image: serviceHiringPodsImg,
      reversed: false,
      paragraphs: [
        "Assemble multi-role engineering squads—or deploy specialized contractors with flexible conversion options—giving your leaders time to validate velocity and team dynamics before extending full-time offers.",
        "Scale distributed engineering hiring across India, the USA, the UK, and Australia with localized compliance, transparent rate cards, and ongoing consultant retention support from our global recruiting bench.",
      ],
      buttonLabel: "Build Your Hiring Pod",
      buttonLink: "/contact",
    },
  ],
  cta: {
    title: "Hire Pre-Vetted IT Talent, Faster",
    description:
      "Partner with our technical recruiters and engineering assessors to place contract specialists, assemble dedicated hiring pods, or close key full-time roles in days.",
    buttonLabel: "Request Talent Now",
    buttonLink: "/contact",
  },
};

export const servicesFaqData = {
  title: "IT Staffing Frequently Asked Questions",
  content:
    "Common questions hiring managers and engineering leaders ask before partnering with DuvoTek for technical staffing.",
  faqs: [
    {
      question: "What makes DuvoTek's IT staffing different from traditional agencies?",
      answer:
        "Every candidate at DuvoTek goes through live coding evaluations, architecture reviews, and domain screening led by experienced engineers before reaching your hiring panel—eliminating unvetted resume spam.",
    },
    {
      question: "How quickly can DuvoTek deliver vetted IT staffing shortlists?",
      answer:
        "For active contract staff augmentation and technical pod requests, we typically deliver a curated shortlist of 3 to 5 vetted candidates within 72 hours, with onboarding in as little as 5 to 10 business days.",
    },
    {
      question: "What engineering and IT roles do you staff?",
      answer:
        "We specialize in Full-Stack & Backend (TypeScript, Node.js, Python, Java, Go, .NET), Frontend & Mobile (React, Next.js, iOS/Android), Cloud & DevOps (AWS, Azure, GCP, Kubernetes, Terraform), Data & AI/ML, QA Automation, and Security/Platform roles.",
    },
    {
      question: "Do you offer contract staffing, contract-to-hire, and permanent direct hire?",
      answer:
        "Yes. You can engage DuvoTek for flexible hourly or monthly contract engineers, risk-free contract-to-hire placements with simple conversion paths, multi-seat dedicated hiring pods, or permanent direct-hire searches.",
    },
    {
      question: "What happens if a placed contractor or permanent hire is not the right fit?",
      answer:
        "Every staffing engagement includes a straightforward replacement guarantee—if a contractor or permanent placement does not meet expectations during the guarantee period, we fast-track a qualified replacement at zero additional search fee.",
    },
    {
      question: "How do we start a technical staffing search with DuvoTek?",
      answer:
        "Share your open role requirements, preferred region (India, USA, UK, or Australia), tech stack, and target start date via our Contact page. An account lead will schedule a quick intake call and begin sourcing the same day.",
    },
  ],
};

export const faqData = {
  enable: true,
  header: {
    title: "Simplifying IT Staffing: **Your Questions Answered**",
    content:
      "Explore clear answers on DuvoTek's technical vetting workflow, staffing turnaround times, contract vs. direct-hire models, and managed IT services.",
  },
  title: "Frequently Asked Questions",
  content:
    "Common questions hiring managers and IT leaders ask before partnering with DuvoTek.",
  faqs: [
    {
      question: "What makes DuvoTek's IT staffing different from traditional agencies?",
      answer:
        "Every candidate at DuvoTek goes through live technical evaluations, portfolio/code reviews, and domain screening led by experienced engineers before reaching your team—so you only interview genuinely qualified specialists.",
    },
    {
      question: "How quickly can DuvoTek deliver vetted IT candidates?",
      answer:
        "For active contract staff augmentation requests, we typically present a curated shortlist of 3 to 5 vetted candidates within 72 hours, with onboarding possible in as little as 5 to 10 business days.",
    },
    {
      question: "What technical roles and skill sets do you staff?",
      answer:
        "We staff across Full-Stack & Backend (TypeScript, Node.js, Python, Java, Go, .NET), Frontend/Mobile (React, Next.js, iOS/Android), Cloud & DevOps (AWS, Azure, GCP, Kubernetes, Terraform), Data & AI/ML, QA Automation, and Enterprise IT/ERP.",
    },
    {
      question: "Do you offer contract, contract-to-hire, direct hire, and managed IT services?",
      answer:
        "Yes. You can engage DuvoTek for flexible hourly/monthly contract augmentation, risk-free contract-to-hire conversions, permanent direct-hire search, or full statement-of-work (SOW) managed IT delivery squads.",
    },
    {
      question: "What happens if a placed contractor or hire is not the right fit?",
      answer:
        "Every engagement includes a clear replacement guarantee—if a contractor or permanent placement does not meet expectations during the guarantee window, we fast-track a replacement at zero additional search fee.",
    },
    {
      question: "How do we start a staffing request or IT services engagement?",
      answer:
        "Send us your role requirements, tech stack, and timeline via our Contact page. A dedicated technical account lead will run a 20-minute intake call and kick off sourcing the same day.",
    },
  ],
};

export const careerData = {
  hero: {
    title: "Accelerate Your Tech Career **with DuvoTek**",
    description:
      "Explore high-impact engineering, cloud, data, and technical recruiting roles across DuvoTek's client network and internal IT delivery teams.",
    buttonLabel: "See Open Roles",
    buttonLink: "#open-positions",
  },
  officeImage: officeImg1,
  stats: [
    { value: "2020", label: "FOUNDED IN" },
    { value: "150+ Clients", label: "HIRING PARTNERS" },
    { value: "Hyderabad", label: "HEADQUARTERS" },
  ],
  whyJoin: {
    title: "Why Grow With DuvoTek?",
    description:
      "Whether joining our internal team or deploying onto top enterprise engagements, DuvoTek puts engineer growth and clarity first.",
    items: [
      {
        title: "High-Impact Projects",
        description:
          "Work directly on modern cloud platforms, mission-critical SaaS architectures, and enterprise data modernization programs.",
      },
      {
        title: "Transparent Matching",
        description:
          "No vague job specs or surprise scope changes—we match your exact engineering strengths with teams where you can ship and thrive.",
      },
      {
        title: "Continuous Career Mobility",
        description:
          "Access ongoing certification support, multi-quarter contract extensions, or seamless conversions to full-time enterprise roles.",
      },
      {
        title: "Dedicated Consultant Care",
        description:
          "Enjoy reliable payroll, clean onboarding, benefits options, and responsive account managers who advocate for your success.",
      },
    ],
  },
  openingsHeading: "Featured IT & Engineering Roles",
  aboutOpeningsHeading: "Open IT & Tech Opportunities",
  openingsSubtitle:
    "Explore active contract-to-hire, full-time engineering, and internal staffing positions open right now.",
  openings: [
    {
      slug: "career-1",
      title: "Senior Full-Stack Engineer",
      type: "Contract-to-Hire",
      location: "Remote (US)",
      vacancies: "2x Openings",
      salary: "$140K–$170K/yr",
      intro:
        "DuvoTek is placing Senior Full-Stack Engineers (TypeScript, React/Next.js, Node.js, PostgreSQL) onto a fast-growing enterprise SaaS client team building high-throughput workflow and analytics applications.",
      responsibilities: [
        "Architect and ship scalable full-stack web features across React, TypeScript, and Node.js microservices.",
        "Design resilient REST/GraphQL APIs and optimize PostgreSQL query performance for enterprise workloads.",
        "Collaborate directly with product managers, UI designers, and DevOps leads in agile two-week sprints.",
        "Write clean unit and integration tests and participate in constructive peer code reviews.",
        "Mentor mid-level engineers and contribute to front-end design system consistency.",
      ],
      requirements: [
        "5+ years of production full-stack software engineering experience using TypeScript, React, and Node.js.",
        "Strong command of relational databases (PostgreSQL), caching (Redis), and modern cloud deployments (AWS or GCP).",
        "Experience building accessible, responsive UI components with Tailwind CSS or modern CSS systems.",
        "Clear written and verbal communication skills for remote cross-functional collaboration.",
        "Track record owning features end to end from architecture design to production monitoring.",
      ],
      offers: [
        "Competitive hourly W-2/corp-to-corp contract rate or salaried conversion package ($140K–$170K/yr).",
        "Comprehensive health benefits, timely bi-weekly payroll, and smooth onboarding with DuvoTek support.",
        "100% remote flexibility with modern hardware allowance and zero commute.",
        "Clear pathway to permanent full-time conversion with our enterprise partner after 6 months.",
      ],
    },
    {
      slug: "career-2",
      title: "Cloud & DevOps Architect",
      type: "Full-time",
      location: "Remote / Hybrid",
      vacancies: "2x Openings",
      salary: "$155K–$185K/yr",
      intro:
        "We are seeking a hands-on Cloud & DevOps Architect to lead multi-region AWS infrastructure automation, Kubernetes platform reliability, and CI/CD standardization across DuvoTek client engagements.",
      responsibilities: [
        "Design and manage production Kubernetes (EKS) clusters, Terraform Infrastructure-as-Code modules, and zero-downtime deployment pipelines.",
        "Implement unified observability stacks using OpenTelemetry, Prometheus, Grafana, and Datadog.",
        "Partner with enterprise IT and engineering leads to lower cloud spend while strengthening uptime SLAs.",
        "Automate secrets management, IAM least-privilege policies, and disaster recovery runbooks.",
      ],
      requirements: [
        "6+ years in Cloud Engineering, SRE, or DevOps roles managing AWS or Azure production environments.",
        "Deep hands-on expertise with Terraform, Kubernetes, Docker, and GitHub Actions or GitLab CI.",
        "Strong Linux networking, load balancing, and container optimization experience.",
        "AWS Solutions Architect Professional or CKA certification is strongly valued.",
      ],
      offers: [
        "Competitive base salary ($155K–$185K/yr) plus annual performance bonus and benefits.",
        "Annual cloud certification and conference stipend.",
        "Flexible hybrid or remote schedule collaborating with senior platform architects.",
        "High-autonomy technical leadership across flagship enterprise cloud transformations.",
      ],
    },
    {
      slug: "career-3",
      title: "Lead Data & AI Engineer",
      type: "Full-time",
      location: "Remote",
      vacancies: "1x Opening",
      salary: "$160K–$195K/yr",
      intro:
        "DuvoTek is looking for a Lead Data & AI Engineer to build reliable data pipelines, analytics lakehouses, and production LLM integration workflows for enterprise technology clients.",
      responsibilities: [
        "Build and maintain scalable ETL/ELT pipelines using Python, Apache Spark, dbt, and Snowflake or Databricks.",
        "Productionize RAG search and structured AI workflow services with clear latency, evaluation, and cost guardrails.",
        "Establish data quality monitoring, lineage governance, and automated schema testing.",
        "Collaborate with product and BI stakeholders to turn raw operational telemetry into executive insights.",
      ],
      requirements: [
        "5+ years building production data engineering pipelines in Python and SQL at scale.",
        "Hands-on experience with Snowflake, BigQuery, Databricks, dbt, and modern orchestration (Airflow/Dagster).",
        "Practical experience integrating vector databases or enterprise LLM APIs safely into backend services.",
        "Strong communication skills able to translate business KPIs into clean data models.",
      ],
      offers: [
        "Top-tier compensation package ($160K–$195K/yr) with medical, dental, vision, and 401(k) match.",
        "Dedicated AI compute & learning budget for tools and research.",
        "Remote-first engineering culture focused on clean delivery over meetings.",
        "Direct leadership voice in shaping modern enterprise data architectures.",
      ],
    },
    {
      slug: "career-4",
      title: "Senior IT Recruiter / Account Lead",
      type: "Full-time",
      location: "Remote",
      vacancies: "2x Openings",
      salary: "$95K–$125K + Comm",
      intro:
        "Join DuvoTek's internal talent organization as a Senior IT Recruiter & Account Lead, partnering directly with engineering VPs and CTOs to source, vet, and place top technology professionals.",
      responsibilities: [
        "Manage full-cycle technical recruiting across software engineering, cloud, DevOps, data, and QA roles.",
        "Run structured intake sessions with client hiring managers to clarify exact stack requirements and team dynamics.",
        "Build deep passive candidate pipelines through GitHub, LinkedIn Recruiter, referrals, and DuvoTek's talent network.",
        "Coordinate smoothly with DuvoTek's technical assessors to maintain high shortlist-to-hire conversion rates.",
      ],
      requirements: [
        "4+ years of proven IT staffing agency or in-house technical recruiting experience.",
        "Genuine fluency across software stacks, cloud tooling, and engineering seniority benchmarks.",
        "Strong relationship-building habits with both C-level/VP stakeholders and senior engineers.",
        "Data-driven discipline keeping ATS records, candidate follow-ups, and client SLAs spotless.",
      ],
      offers: [
        "Strong base salary ($95K–$125K) plus uncapped placement & account commission structure.",
        "Access to DuvoTek's practicing engineering assessors so you win hiring manager trust fast.",
        "Full remote autonomy, health benefits, and clear growth into Practice Director.",
        "Supportive collaborative team that values long-term client relationships over transactional volume.",
      ],
    },
  ] as CareerOpening[],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "post-1",
    title: "Contract vs. Full-Time IT Staffing: Choosing the Right Hiring Mix",
    description:
      "How engineering leaders balance permanent core teams with flexible contract staff augmentation to ship on schedule.",
    date: "17 Sep, 2025",
    author: "Alex Johnson",
    authorImage: authorImg1,
    image: blogImg1,
    intro:
      "Modern engineering organizations rarely rely on a single hiring model. Balancing core full-time headcount with specialized IT contractors lets CTOs respond to shifting product deadlines without inflating fixed overhead.",
    sectionOneTitle: "When Staff Augmentation Outperforms Slow Requisitions",
    sectionOneBody:
      "Full-time recruiting cycles often stretch 60 to 90 days—too slow when a cloud migration, platform rewrite, or enterprise client rollout hits your sprint calendar. Bringing in vetted contract specialists lets internal architects stay focused on core IP while experienced engineers fill immediate skill gaps.",
    sectionTwoTitle: "Building a Balanced IT Workforce Strategy",
    benefits: [
      {
        title: "Faster Time-to-Productivity",
        text: "Pre-vetted IT contractors onboard in days and bring ready-made production patterns for React, Python, Kubernetes, and cloud platforms.",
      },
      {
        title: "Protected Budget Flexibility",
        text: "Scale engineering capacity up during peak roadmap pushes and adjust smoothly once major launches stabilize.",
      },
      {
        title: "Try-Before-Hire Confidence",
        text: "Contract-to-hire engagements let both your team and the engineer verify real collaboration fit before making a permanent offer.",
      },
      {
        title: "Specialized Surge Expertise",
        text: "Bring in niche cloud security, SAP/ERP, or AI pipeline specialists strictly for the phases where deep specialization counts.",
      },
      {
        title: "Reduced Burnout for Core Staff",
        text: "Prevent sprint overload and attrition among your permanent engineers by reinforcing high-pressure delivery queues early.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, we help technology leaders design hybrid workforce plans combining direct-hire foundations with agile contract staffing.",
      "Planning your next hiring quarter? Connect with DuvoTek to benchmark contractor availability and rates across your core stack.",
    ],
  },
  {
    slug: "post-2",
    title: "How Structured Technical Vetting Cuts Time-to-Hire by 60%",
    description:
      "Why engineering-led candidate screening eliminates resume noise and boosts first-round interview pass rates.",
    date: "26 Sep, 2025",
    author: "Arlene McCoy",
    authorImage: authorImg2,
    image: blogImg2,
    intro:
      "Keyword-matched resumes are the biggest time sink in technical recruiting. When hiring managers review dozens of poorly screened profiles, senior engineers burn critical sprint hours running dead-end interviews.",
    sectionOneTitle: "Replacing Resume Filtering With Engineering Calibration",
    sectionOneBody:
      "Effective technical vetting pairs recruiter domain discovery with hands-on evaluations conducted by practicing senior engineers. By testing live problem solving, system architecture trade-offs, and communication clarity upfront, teams interview three strong finalists instead of twenty mismatched applicants.",
    sectionTwoTitle: "Benefits of a Structured Vetting Funnel",
    benefits: [
      {
        title: "Higher Offer Acceptance Rates",
        text: "Streamlined two-step client interviews keep top passive candidates engaged before competing offers arrive.",
      },
      {
        title: "Protected Engineering Hours",
        text: "Save senior developers up to 15 hours per hire by eliminating unproductive phone screens.",
      },
      {
        title: "Objective Role Scorecards",
        text: "Calibrate candidates against concrete architectural, testing, and collaboration benchmarks rather than buzzwords.",
      },
      {
        title: "Lower Early Attrition",
        text: "Thorough technical and cultural alignment dramatically improves 12-month retention for direct hires and contractors alike.",
      },
      {
        title: "Consistent Quality at Scale",
        text: "Maintain the exact same engineering hiring bar whether onboarding one specialist or standing up an entire 12-person pod.",
      },
    ],
    closingParagraphs: [
      "Every candidate presented by DuvoTek passes both domain screening and hands-on technical assessment tailored to your exact role.",
      "Ready to stop sorting through noisy applicant queues? Partner with DuvoTek for interview-ready shortlists in 72 hours.",
    ],
  },
  {
    slug: "post-3",
    title: "Scaling Distributed Engineering Teams Across Global Time Zones",
    description:
      "Practical playbooks for blending onshore, nearshore, and global IT talent without sacrificing collaboration.",
    date: "01 Oct, 2025",
    author: "Dianne Russell",
    authorImage: authorImg3,
    image: blogImg3,
    intro:
      "Talent shortages in single metro hubs no longer constrain high-performing software organizations. Distributed IT staffing unlocks senior engineering depth across North America, Europe, Latin America, and APAC when backed by clean operating habits.",
    sectionOneTitle: "Designing Overlap Windows That Actually Work",
    sectionOneBody:
      "Successful distributed teams don't scatter individuals across disconnected hours—they align pods around a minimum 4-to-5-hour daily overlap window for standups, architecture pairing, and pull-request reviews while using asynchronous specs to keep momentum continuous.",
    sectionTwoTitle: "Keys to High-Output Global Tech Teams",
    benefits: [
      {
        title: "Curated Time-Zone Alignment",
        text: "Match nearshore and global engineers specifically to your core team's overlap hours for real-time pairing.",
      },
      {
        title: "Clear Onboarding Runbooks",
        text: "Document local dev setup, CI conventions, and product context so remote contractors ship PRs in week one.",
      },
      {
        title: "Compliant Cross-Border Payroll",
        text: "Eliminate international entity complexity with vetted local contracts, tax compliance, and timely payouts.",
      },
      {
        title: "Unified Tooling & Ownership",
        text: "Embed augmented engineers directly into your Slack, Jira, and GitHub workflows rather than siloing contractors.",
      },
      {
        title: "Follow-the-Sun Support",
        text: "Leverage geographically distributed SRE and IT operations specialists for true 24/7 production coverage.",
      },
    ],
    closingParagraphs: [
      "DuvoTek sources and supports vetted engineers across major global tech hubs so your teams scale without geographic bottlenecks.",
      "Talk with our workforce architects to design a reliable distributed staffing model tailored to your engineering culture.",
    ],
  },
  {
    slug: "post-4",
    title: "Cloud Modernization Through Dedicated IT Staff Augmentation",
    description:
      "Closing the cloud, Kubernetes, and data architecture skills gap to deliver enterprise migrations on budget.",
    date: "09 Oct, 2025",
    author: "Theresa Webb",
    authorImage: authorImg4,
    image: blogImg4,
    intro:
      "Migrating legacy monoliths to cloud-native AWS, Azure, or GCP architectures frequently stalls because internal teams lack specialized Kubernetes, Terraform, and cloud networking experience alongside daily feature delivery.",
    sectionOneTitle: "Pairing Cloud Architects With Internal Teams",
    sectionOneBody:
      "Rather than handing critical infrastructure over to an opaque external vendor that walks away with institutional knowledge, dedicated IT staff augmentation embeds seasoned cloud engineers directly alongside your developers—accelerating delivery while upskilling permanent staff.",
    sectionTwoTitle: "Where Cloud Staffing Drives Immediate ROI",
    benefits: [
      {
        title: "Infrastructure-as-Code Standardization",
        text: "Establish clean Terraform modules and automated environment provisioning across dev, staging, and prod.",
      },
      {
        title: "Zero-Downtime Container Adoption",
        text: "Accelerate EKS/AKS rollouts, service mesh tuning, and CI/CD container pipelines safely.",
      },
      {
        title: "FinOps & Cost Optimization",
        text: "Identify over-provisioned compute clusters and optimize database/storage tiers early in migration.",
      },
      {
        title: "Built-In Knowledge Transfer",
        text: "Internal engineers pair daily with augmented specialists, ensuring full operational ownership at project completion.",
      },
      {
        title: "Predictable Milestone Velocity",
        text: "Keep legacy application maintenance moving forward while dedicated cloud talent builds the new platform.",
      },
    ],
    closingParagraphs: [
      "DuvoTek maintains a deep active bench of certified AWS, Azure, GCP, and DevOps specialists ready to deploy into your cloud initiatives.",
      "Accelerate your infrastructure roadmap—reach out to DuvoTek for cloud staffing or managed DevOps pods.",
    ],
  },
  {
    slug: "post-5",
    title: "Retaining Top Software Talent in a Competitive Market",
    description:
      "What actually keeps senior engineers engaged across contract extensions and permanent IT teams.",
    date: "24 Sep, 2025",
    author: "Theresa Webb",
    authorImage: authorImg5,
    image: blogImg5,
    intro:
      "Landing an exceptional software engineer is only half the win—retaining them through critical product cycles protects institutional context and prevents expensive re-hiring delays.",
    sectionOneTitle: "Beyond Base Compensation",
    sectionOneBody:
      "While competitive pay gets candidates to the table, senior engineers stay where technical debt is respected, goals are clear, and managers shield teams from chaotic priority churn. The same principle applies to long-term IT contractors: clarity, respect, and growth keep retention above 90%.",
    sectionTwoTitle: "Proven Retention Habits for Tech Leaders",
    benefits: [
      {
        title: "Clear 30-60-90 Day Onboarding",
        text: "Give new hires and contractors concrete architectural context and early shippable wins during their first month.",
      },
      {
        title: "Meaningful Technical Ownership",
        text: "Empower senior engineers to influence design decisions and modern tooling choices rather than pure ticket execution.",
      },
      {
        title: "Consistent Feedback Loops",
        text: "Hold structured 1:1 check-ins for both permanent staff and augmented talent to surface blockers early.",
      },
      {
        title: "Clean Path to Conversion",
        text: "Offer high-performing contractors transparent opportunities for extensions or permanent conversion.",
      },
      {
        title: "Market-Aligned Compensation Reviews",
        text: "Benchmark salaries and contract rates annually against live demand for scarce cloud, AI, and full-stack skills.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, our talent care doesn't stop on start day—we partner closely with managers and placed engineers to keep satisfaction high.",
      "Contact DuvoTek for live compensation benchmarks and retention-focused IT staffing support.",
    ],
  },
  {
    slug: "post-6",
    title: "When to Choose Managed IT Services vs. In-House Hiring",
    description:
      "A practical decision framework for CIOs weighing managed delivery squads against building permanent internal functions.",
    date: "07 Oct, 2025",
    author: "Esther Howard",
    authorImage: authorImg3,
    image: blogImg6,
    intro:
      "Technology executives constantly decide which capabilities belong permanently in-house and which initiatives move faster through Managed IT Services or turnkey engineering squads.",
    sectionOneTitle: "Separating Core Product Differentiators From Operational Load",
    sectionOneBody:
      "If your permanent engineers spend half their week triaging infrastructure tickets, manual QA regressions, or legacy integration maintenance, product innovation slows to a crawl. Delegating defined IT operations or turnkey modernization streams to a managed DuvoTek squad restores focus to core product bets.",
    sectionTwoTitle: "How Managed IT Complements In-House Teams",
    benefits: [
      {
        title: "24/7 Operational Coverage",
        text: "Guarantee SLA-backed monitoring, incident triage, and cloud maintenance without pulling core developers onto overnight rotations.",
      },
      {
        title: "Predictable Cost Governance",
        text: "Lock in clear monthly or milestone-based delivery scopes aligned with quarterly IT budgets.",
      },
      {
        title: "Immediate Full-Stack Capacity",
        text: "Launch projects with an already-calibrated team of architect, developers, QA, and project lead from day one.",
      },
      {
        title: "Seamless Transition Options",
        text: "Structured build-operate-transfer (BOT) paths let you bring operations in-house cleanly when ready.",
      },
      {
        title: "Unified Accountability",
        text: "One delivery partner accountable for sprint velocity, quality metrics, and operational uptime.",
      },
    ],
    closingParagraphs: [
      "Whether you need one senior contractor or a full managed IT delivery pod, DuvoTek tailors the engagement model to your roadmap.",
      "Schedule an IT workforce consultation with DuvoTek to map the right mix of staffing and managed services.",
    ],
  },
];

export const termsData = {
  title: "Terms of Service",
  intro:
    'Welcome to DuvoTek\'s website and services. By accessing or using our website, IT staffing solutions, or managed technology services, you agree to be bound by these Terms of Service ("Terms"). Please read these Terms carefully before engaging our services.',
  sections: [
    {
      heading: "1. Staffing & IT Services",
      body: "DuvoTek provides information technology staffing, contract staff augmentation, direct-hire technical recruiting, and managed IT delivery services. Specific roles, statement-of-work deliverables, rates, and replacement guarantees are governed by each applicable Master Services Agreement (MSA) or Statement of Work (SOW).",
    },
    {
      heading: "2. Intellectual Property",
      body: "All branding, content, methodologies, and materials on our website remain the exclusive property of DuvoTek or its licensors. Work product created specifically for clients during paid staffing or managed IT engagements is governed by the IP assignment clauses in the executed client agreement.",
    },
    {
      heading: "3. Client & Candidate Responsibilities",
      body: "Clients and candidates agree to provide accurate role specifications, employment credentials, and project information, and to comply with applicable labor, equal-opportunity, and workplace regulations across all engagements.",
    },
    {
      heading: "4. Confidentiality",
      body: "DuvoTek safeguards proprietary business plans, hiring forecasts, compensation terms, and candidate resumes under strict non-disclosure commitments and will not share confidential information with unauthorized third parties.",
    },
    {
      heading: "5. Limitations of Liability",
      body: "This website and general informational resources are provided \"as is\" without implied warranties. Liability governing active staffing placements or managed IT services is defined exclusively in the signed commercial agreement between DuvoTek and the client.",
    },
    {
      heading: "6. Indemnification",
      body: "You agree to indemnify and hold DuvoTek harmless against claims, damages, or expenses resulting from misuse of this website or breach of these Terms.",
    },
    {
      heading: "7. Governing Law",
      body: "These Terms shall be governed by and construed in accordance with the laws of the State of California, with disputes subject to the courts located in Santa Clara County, California, unless otherwise stated in an executed client MSA.",
    },
    {
      heading: "8. Modifications",
      body: "DuvoTek reserves the right to update these Terms periodically. Updated versions take effect when posted on this page, and continued use of the site constitutes acceptance of the revised Terms.",
    },
  ],
  supportEmail: "support@duvotek.com",
  closingNote:
    "By using DuvoTek's website or staffing services, you acknowledge that you have read and agreed to these Terms of Service.",
};

export const privacyData = {
  title: "Privacy Policy",
  intro:
    "At DuvoTek, protecting the privacy of client hiring leaders, job seekers, and placed consultants is central to our operations. This Privacy Policy explains how we collect, use, store, and protect information across our IT staffing and technology services.",
  sections: [
    {
      heading: "1. Information We Collect",
      body: "We collect information you voluntarily submit when requesting IT talent, inquiring about managed IT services, or applying for open roles—including your name, business or personal email, phone number, resume/CV, portfolio links, and staffing scope—along with essential site reliability telemetry.",
    },
    {
      heading: "2. How We Use Information",
      body: "DuvoTek uses collected information strictly to evaluate and match candidates with relevant IT opportunities, coordinate client staffing searches and managed IT engagements, respond to inquiries, and fulfill legal or payroll compliance obligations.",
    },
    {
      heading: "3. Data Security & Access Controls",
      body: "All resumes, client requisitions, and communications are protected with encryption in transit and at rest, role-based access controls, and strict internal data-handling policies.",
    },
    {
      heading: "4. Candidate & Client Confidentiality",
      body: "We never sell personal or candidate data, and we only share candidate profiles with prospective hiring teams with clear job-matching intent and consent.",
    },
    {
      heading: "5. Data Retention",
      body: "We retain candidate, client, and engagement records only as long as necessary for active recruiting consideration, ongoing staffing support, or statutory compliance.",
    },
    {
      heading: "6. Third-Party Processors",
      body: "Trusted infrastructure, applicant-tracking, background-verification, and payroll partners used to deliver our services are bound by strict confidentiality and data processing agreements.",
    },
    {
      heading: "7. Your Privacy Rights",
      body: "Depending on your jurisdiction, you may request access to, updates to, or deletion of your personal profile or resume held by DuvoTek at any time by contacting our team.",
    },
    {
      heading: "8. Policy Updates",
      body: "DuvoTek may update this Privacy Policy periodically to reflect evolving recruiting practices or regulations. Revisions will be posted directly on this page.",
    },
  ],
  supportEmail: "support@duvotek.com",
  closingNote:
    "If you have any questions about how DuvoTek handles candidate or client data, please reach out to our team.",
};
