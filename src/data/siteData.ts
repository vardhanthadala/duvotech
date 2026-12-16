import type { ImageMetadata } from "astro";

import companyLogo0 from "@/assets/images/company-logo.webp";
import companyLogo1 from "@/assets/images/company-logo-1.webp";
import companyLogo2 from "@/assets/images/company-logo-2.webp";
import companyLogo3 from "@/assets/images/company-logo-3.webp";
import companyLogo4 from "@/assets/images/company-logo-4.webp";
import companyLogo5 from "@/assets/images/company-logo-5.webp";
import companyLogo6 from "@/assets/images/company-logo-6.webp";

import riskImg from "@/assets/images/risk.webp";
import customerImg from "@/assets/images/customer.webp";
import assuranceImg from "@/assets/images/assurance.webp";
import pattern2Img from "@/assets/images/pattern-2.webp";
import aboutHeroImg from "@/assets/images/about-hero.webp";
import officeImg1 from "@/assets/images/office-img-1.webp";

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
  { src: companyLogo0, alt: "Binance" },
  { src: companyLogo1, alt: "Shopify" },
  { src: companyLogo2, alt: "YouTube" },
  { src: companyLogo3, alt: "Canva" },
  { src: companyLogo4, alt: "Roku" },
  { src: companyLogo5, alt: "Spotify" },
  { src: companyLogo6, alt: "Red Hat" },
];

export const homeData = {
  banner: {
    title: "Safeguarding Online Presence, <br> **Protecting Your Data Fast.**",
    content:
      "In today's digital age, software security is paramount. Vulnerabilities can lead to data breaches, financial losses, and reputational damage.",
    button: {
      enable: true,
      label: "Get Started Now",
      link: "/contact",
    },
  },
  servicesPreview: {
    title: "Robust & Tailored <br> Software Security Solutions",
    items: [
      {
        icon: "service-1" as const,
        title: "Security Audits",
        description:
          "Comprehensive security audits: code analysis, penetration testing, secure code review.",
        link: "/services",
      },
      {
        icon: "service-2" as const,
        title: "Security Training",
        description:
          "Empower your team with practical security training programs focused on secure coding practices.",
        link: "/services",
      },
      {
        icon: "service-3" as const,
        title: "Security Consulting",
        description:
          "Leverage our expertise through tailored security consulting services for secure SDLC implementation.",
        link: "/services",
      },
    ],
  },
  features: {
    title: "Secure Your Software,<br> **Safeguard Your Business**",
    description:
      "Our services are tailored to meet the unique security needs of your software and applications. Contact us for a customized solution.",
    items: [
      {
        id: 0,
        icon: "FaAsterisk",
        image: riskImg,
        title: "Risk Mitigation",
        cardCaption:
          "Proactively identify vulnerabilities and safeguard <br> your software from potential data.",
        description:
          "Proactively identify vulnerabilities and safeguard your software from potential data breaches and cyber threats.",
      },
      {
        id: 1,
        icon: "FaHandHoldingHeart",
        image: customerImg,
        title: "Customer Trust",
        cardCaption:
          "Gain up to 90 percent of customer trust to save <br> their business with our security",
        description:
          "Build a strong reputation for security and reliability, fostering customer trust in your software solutions.",
      },
      {
        id: 2,
        icon: "FaExpand",
        image: assuranceImg,
        title: "Compliance Assurance",
        cardCaption:
          "We maintain 100% Compliance Assurance to <br> protect your customer from any security threats.",
        description:
          "Stay compliant with industry regulations and standards, avoiding costly fines and legal penalties associated.",
      },
    ],
  },
  aboutSplit: {
    title: "Trusted Partners in Fortifying **Software Protecting Businesses**",
    paragraphs: [
      "DuvoTek is a leading provider of comprehensive software security solutions.",
      "With a team of seasoned security experts and developers, we offer a range of services including security assessments and secure software development training.",
    ],
    image: pattern2Img,
    button: {
      label: "Learn More",
      link: "/about",
    },
  },
  blogSection: {
    title: "Stay Ahead of the Curve: <br> **Insights on Software Security**",
    subtitle: "Explore our latest articles, whitepapers, and thought leadership content.",
  },
};

export const testimonialsData = {
  title: "Trusted by Industry Leaders",
  subtitle:
    "See what our clients have to say about our software security solutions. We prioritize integrity and collaboration to safeguard your digital assets.",
  items: [
    {
      quote:
        "DuvoTek's expertise in software security has been invaluable for our organization. Their comprehensive code review and penetration testing services helped us identify and address critical vulnerabilities in our applications.",
      name: "Jenny Wilson",
      role: "Founder & CEO",
      image: clientImg1,
    },
    {
      quote:
        "DuvoTek's comprehensive assessments helped us identify and resolve critical vulnerabilities in our software applications, ensuring we were protected from potential threats before they were exploited.",
      name: "John Doe",
      role: "CTO, TechCorp",
      image: clientImg2,
    },
    {
      quote:
        "The expertise and guidance from DuvoTek's consultants were invaluable in revamping our software security posture. Their tailored approach helped us implement best practices and strengthen our defenses.",
      name: "Alex Johnson",
      role: "CISO, FinanceCo",
      image: clientImg3,
    },
    {
      quote:
        "DuvoTek's comprehensive security assessments helped us gain a deep understanding of our applications' vulnerabilities. Their thorough approach and expert recommendations enabled us to strengthen our security posture significantly.",
      name: "David Lee",
      role: "CTO, InnovaTech Solutions",
      image: clientImg4,
    },
    {
      quote:
        "Partnering with DuvoTek transformed how our engineering teams ship secure code. Their automated security reviews and practical playbooks elevated our release confidence across every service.",
      name: "Jessica Brown",
      role: "Director of Software",
      image: clientImg3,
    },
    {
      quote:
        "DuvoTek's continuous threat modeling and SDLC advisory helped us eliminate architectural blind spots early, cutting remediation time in half while meeting strict enterprise compliance.",
      name: "Robert Davis",
      role: "CISO, DataSecure Corp",
      image: clientImg4,
    },
  ],
};

export const ctaData = {
  title: "Fortify Your Software, Secure Your Future",
  description:
    "With a team of seasoned security experts and developers, we offer a range of services including security assessments.",
  buttonLabel: "Get Started Now",
  buttonLink: "/contact",
};

export const aboutData = {
  hero: {
    title: "DuvoTek Security: Safeguarding Your **Digital Frontier**",
    description:
      "At DuvoTek, we are dedicated to fortifying your software applications and systems against ever-evolving cyber threats.",
    image: aboutHeroImg,
    button: {
      label: "Join Our Team",
      link: "/career",
    },
  },
  stats: [
    { value: "2010", label: "FOUNDED IN" },
    { value: "100+ Company", label: "PORTFOLIO" },
    { value: "Silicon Valley", label: "HEADQUARTER" },
  ],
  story: {
    title: "Safeguarding Your <br> Digital Frontier",
    paragraphs: [
      "At DuvoTek, we are dedicated to fortifying your software applications and systems against ever-evolving cyber threats. Our mission is to empower your organization with robust security solutions.",
      "Founded in 2012, DuvoTek has established itself as a trusted partner in the software security domain. Our team of seasoned security experts and developers possesses extensive knowledge and hands-on experience in identifying and mitigating vulnerabilities, implementing secure coding practices, and fortifying software architectures.",
    ],
  },
  coreValues: {
    title: "Our Core Values",
    subtitle:
      "We understand that software security is a multifaceted challenge that requires a holistic approach.",
    items: [
      {
        title: "Integrity",
        description:
          "We uphold the highest ethical standards and prioritize transparency in our operations, fostering trust with our clients.",
      },
      {
        title: "Expertise",
        description:
          "Our team continuously invests in staying ahead of the curve, mastering the latest security best practices, technologies, and industry trends.",
      },
      {
        title: "Collaboration",
        description:
          "We partner closely with engineering, product, and leadership teams to embed practical security practices into every stage of delivery.",
      },
      {
        title: "Continuous Improvement",
        description:
          "We embrace a culture of continuous learning and strive to enhance our services consistently, ensuring we provide cutting-edge security solutions.",
      },
    ],
  },
  team: {
    title: "Team Pioneers in Online & Software Security Excellence",
    subtitle:
      "A team defined by reliability, vigilance, and commitment to safeguarding clients' digital assets.",
    members: [
      { name: "Guy Hawkins", role: "Co Founder and CEO", image: memberImg1 },
      { name: "Leslie Alexander", role: "Co Founder and CTO", image: memberImg2 },
      { name: "Marvin McKinney", role: "Head of Marketing", image: memberImg3 },
      { name: "Courtney Henry", role: "UI Designer", image: memberImg4 },
      { name: "Cameron Williamson", role: "Software Developer", image: memberImg5 },
      { name: "Dianne Russell", role: "Junior Developer", image: memberImg6 },
      { name: "Theresa Webb", role: "Marketing Manager", image: memberImg7 },
      { name: "Kathryn Murphy", role: "Content Writer", image: memberImg8 },
    ],
  },
};

export const servicesData = {
  hero: {
    title: "Our Security solutions make **your online presence safe!**",
    description:
      "In today's digital age, software security is paramount. Vulnerabilities can lead to data breaches, financial losses, and reputational damage.",
    buttonLabel: "Get Started Now",
    buttonLink: "/contact",
  },
  services: [
    {
      title: "Security Audits",
      icon: "service-1" as const,
      spin: true,
      reversed: false,
      paragraphs: [
        "Identify vulnerabilities and security flaws in your codebase through comprehensive code analysis, ensuring compliance with industry standards and best practices.",
        "Simulate real-world cyber attacks to uncover weaknesses in your applications and systems, allowing you to proactively address potential entry points for malicious actors.",
      ],
      buttonLabel: "Get Started",
      buttonLink: "/contact",
    },
    {
      title: "Security Training",
      icon: "service-2" as const,
      spin: true,
      reversed: true,
      paragraphs: [
        "Equip your development team with the knowledge and skills to write secure, resilient, and robust code through comprehensive training programs covering secure coding techniques, vulnerability prevention, and industry best practices.",
        "Empower your team to identify and address security risks early in the development lifecycle through hands-on threat modeling workshops, enabling them to design secure architectures and mitigate potential threats.",
      ],
      buttonLabel: "Get Started",
      buttonLink: "/contact",
    },
    {
      title: "Security Consulting",
      icon: "service-3" as const,
      spin: false,
      reversed: false,
      paragraphs: [
        "Integrate security best practices throughout your entire software development lifecycle (SDLC) with expert guidance and customized solutions, ensuring security is a fundamental consideration at every stage.",
        "Develop comprehensive strategies to identify, assess, and mitigate security risks within your organization through thorough risk assessments and risk management frameworks tailored to your specific needs.",
      ],
      buttonLabel: "Get Started",
      buttonLink: "/contact",
    },
  ],
};

export const faqData = {
  enable: true,
  header: {
    title: "Unlocking Software Security: **Your Questions Answered**",
    content:
      "Explore our comprehensive FAQ section to gain valuable insights and clarity on software security best practices, services, and solutions.",
  },
  title: "Frequently Asked Questions",
  content:
    "This FAQ section covers common questions that potential clients may have about software security.",
  faqs: [
    {
      question: "What is software security, and why is it important?",
      answer:
        "Software security refers to the practices and measures taken to protect software applications and systems from potential vulnerabilities, threats, and cyber attacks. It is crucial because software powers critical infrastructure, handles sensitive data, and enables essential business.",
    },
    {
      question: "What services does DuvoTek offer?",
      answer:
        "DuvoTek offers end-to-end software security audits, penetration testing, secure code reviews, hands-on developer security training, threat modeling workshops, and bespoke AppSec and SDLC consulting.",
    },
    {
      question: "How does DuvoTek ensure the confidentiality of client information?",
      answer:
        "We enforce strict mutual non-disclosure agreements, zero-trust encrypted handling of source code and findings, isolated assessment environments, and minimal data retention policies across all client engagements.",
    },
    {
      question: "What industries does DuvoTek serve?",
      answer:
        "DuvoTek partners with fast-growing SaaS platforms, fintech and financial services, healthcare technology providers, e-commerce enterprises, and critical cloud infrastructure teams worldwide.",
    },
    {
      question: "How long does a typical security assessment or consulting engagement take?",
      answer:
        "Focused application penetration tests and targeted code reviews typically take 1 to 3 weeks, while comprehensive SDLC architecture transformations and ongoing advisory programs scale to your release roadmap.",
    },
    {
      question: "How can our engineering team get started with DuvoTek?",
      answer:
        "Reach out via our Contact page with your application scope and timeline. Our security architects will schedule a scoping session and deliver a tailored engagement plan within 48 hours.",
    },
  ],
};

export const careerData = {
  hero: {
    title: "Join the Vanguard: Careers **at DuvoTek**",
    description:
      "Build the next generation of resilient software defenses alongside experienced security engineers, researchers, and designers.",
    buttonLabel: "See Job Openings",
    buttonLink: "/contact",
  },
  officeImage: officeImg1,
  stats: [
    { value: "2010", label: "FOUNDED IN" },
    { value: "100+ Company", label: "PORTFOLIO" },
    { value: "Silicon Valley", label: "HEADQUARTER" },
  ],
  whyJoin: {
    title: "Why Join DuvoTek?",
    description:
      "At DuvoTek, we are more than just a company – we are a community of passionate professionals dedicated to safeguarding the digital world.",
    items: [
      {
        title: "Pioneering Solutions",
        description:
          "As a leader in the software security industry, we are at the forefront of developing cutting-edge solutions that protect organizations from ever-evolving cyber threats.",
      },
      {
        title: "Collaborative Culture",
        description:
          "We foster a collaborative and inclusive culture where diverse perspectives are valued and encouraged.",
      },
      {
        title: "Professional Growth",
        description:
          "At DuvoTek, we prioritize the professional development of our employees. We offer continuous training opportunities, mentorship programs, and exposure to the latest technologies and methodologies, ensuring you stay ahead of the curve in the rapidly evolving software security landscape.",
      },
      {
        title: "Meaningful Impact",
        description:
          "Your contributions at DuvoTek will have a direct and meaningful impact on protecting digital assets and securing critical software applications.",
      },
    ],
  },
  openingsHeading: "Our Opened positions",
  aboutOpeningsHeading: "Join Our Dynamic Team",
  openingsSubtitle:
    "Explore exciting opportunities to be part of DuvoTek's journey. We're on the lookout for talented individuals.",
  openings: [
    {
      slug: "career-1",
      title: "UI/UX Designer",
      type: "Full-time",
      location: "Remote",
      vacancies: "2x Vacant",
      salary: "$30.00/Year",
      intro:
        "At DuvoTek, we are seeking a talented and passionate UI/UX Designer to join our team of software security experts. In this role, you will play a vital part in crafting exceptional user experiences for our cutting-edge security solutions and platforms.",
      responsibilities: [
        "Collaborate with cross-functional teams, including developers, security analysts, and product managers, to understand user needs and translate them into intuitive and user-friendly designs.",
        "Conduct user research, usability testing, and analyze user behavior to identify areas for improvement and inform design decisions.",
        "Create wireframes, prototypes, and high-fidelity mockups to communicate design concepts and gather feedback from stakeholders.",
        "Design visually appealing and consistent user interfaces that adhere to best practices and industry standards for usability, accessibility, and branding guidelines.",
        "Stay up-to-date with emerging design trends, technologies, and software security industry developments to continuously improve our products' user experience.",
        "Participate in design reviews and provide constructive feedback to ensure design quality and consistency across our product portfolio.",
      ],
      requirements: [
        "Bachelor's degree in Human-Computer Interaction (HCI), Interaction Design, Graphic Design, or a related field.",
        "Proven experience in UI/UX design, with a strong portfolio demonstrating successful projects and design thinking methodologies.",
        "Proficiency in industry-standard design tools such as Sketch, Figma, Adobe Creative Suite, or similar.",
        "Strong understanding of user-centered design principles, usability best practices, and accessibility guidelines.",
        "Excellent communication and collaboration skills, with the ability to articulate design decisions and present ideas effectively.",
        "Analytical mindset with the ability to synthesize user research data and translate it into meaningful design solutions.",
        "Familiarity with front-end development technologies (HTML, CSS, JavaScript) is a plus.",
        "Knowledge of software security principles and best practices is preferred but not required.",
      ],
      offers: [
        "Competitive compensation package, including a comprehensive benefits plan.",
        "Opportunities for professional growth and training in the latest design tools and methodologies.",
        "A collaborative and innovative work environment that values creativity and personal development.",
        "The chance to work on cutting-edge software security solutions that make a real impact in protecting digital assets.",
        "If you are passionate about creating exceptional user experiences and have a strong desire to contribute to the field of software security, we encourage you to apply for this exciting opportunity at DuvoTek.",
        "To apply, please submit your resume, portfolio, and a brief cover letter outlining your qualifications and interest in the role.",
      ],
    },
    {
      slug: "career-2",
      title: "Framer Developer",
      type: "Full-time",
      location: "Remote",
      vacancies: "2x Vacant",
      salary: "$30.00/Year",
      intro:
        "At DuvoTek, we are seeking a skilled Framer Developer to transform complex cybersecurity workflows and interactive product stories into fast, responsive web experiences.",
      responsibilities: [
        "Build interactive marketing pages, microsites, and product showcases in Framer with pixel-accurate responsiveness.",
        "Collaborate closely with DuvoTek designers and engineers to translate Figma systems into reusable interactive components.",
        "Optimize animations, page load performance, and accessibility across desktop and mobile viewports.",
        "Maintain clean CMS structures and documentation so marketing and product teams can ship updates seamlessly.",
      ],
      requirements: [
        "Proven portfolio of production websites built in Framer with custom React/TypeScript overrides.",
        "Strong grasp of modern CSS layout, motion choreography, and responsive typography.",
        "Familiarity with web security hygiene, performance budgets, and SEO best practices.",
        "Strong communication skills and comfort working asynchronously with distributed teams.",
      ],
      offers: [
        "Competitive compensation package, including a comprehensive benefits plan.",
        "Remote-first flexibility and dedicated hardware & learning stipends.",
        "A collaborative and innovative work environment that values craft and security engineering.",
        "Direct impact on how enterprise teams discover and adopt DuvoTek security solutions.",
      ],
    },
    {
      slug: "career-3",
      title: "Webflow Developer",
      type: "Full-time",
      location: "Remote",
      vacancies: "2x Vacant",
      salary: "$30.00/Year",
      intro:
        "At DuvoTek, we are looking for a detail-oriented Webflow Developer to architect scalable, high-converting digital experiences for our security research and advisory lines.",
      responsibilities: [
        "Translate high-fidelity designs into clean, semantic Webflow builds using scalable class naming conventions.",
        "Architect structured CMS collections for security whitepapers, case studies, and engineering resources.",
        "Implement subtle JavaScript interactions, form integrations, and technical SEO optimizations.",
        "Partner with product marketing and design leads to ship rapid experiments and landing pages.",
      ],
      requirements: [
        "Extensive hands-on experience building production B2B/SaaS websites in Webflow.",
        "Proficiency with HTML, CSS, JavaScript, and Webflow CMS API integrations.",
        "Sharp eye for typography, grid alignment, spacing consistency, and cross-browser QA.",
        "Ability to thrive in a remote, high-ownership engineering culture.",
      ],
      offers: [
        "Competitive compensation package, including a comprehensive benefits plan.",
        "Opportunities for professional growth and cross-disciplinary security training.",
        "Supportive, remote-friendly team focused on long-term quality over rush work.",
        "Opportunity to shape the digital presence of a growing software security brand.",
      ],
    },
    {
      slug: "career-4",
      title: "Customer Support Executives",
      type: "Full-time",
      location: "Remote",
      vacancies: "2x Vacant",
      salary: "$30.00/Year",
      intro:
        "At DuvoTek, we are hiring empathetic, technically sharp Customer Support Executives to guide enterprise software teams through onboarding, assessment scheduling, and security tooling questions.",
      responsibilities: [
        "Serve as the primary point of contact for client inquiries, ensuring responsive, accurate, and thoughtful communication.",
        "Triage technical support tickets and coordinate smoothly with DuvoTek security analysts and engineers.",
        "Maintain detailed knowledge-base articles and client onboarding guides to streamline common workflows.",
        "Gather customer feedback to inform product improvements and service quality metrics.",
      ],
      requirements: [
        "Proven experience in B2B SaaS or technical customer support roles.",
        "Strong written and verbal communication skills with a calm, problem-solving mindset.",
        "Familiarity with modern web applications, ticketing platforms, and basic security concepts.",
        "Comfort collaborating across time zones with distributed security teams.",
      ],
      offers: [
        "Competitive compensation package, including a comprehensive benefits plan.",
        "Structured training in software security fundamentals and enterprise workflows.",
        "A collaborative, supportive environment where customer advocacy drives every decision.",
        "Clear growth paths into Customer Success, Operations, or Security Program Management.",
      ],
    },
  ] as CareerOpening[],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "post-1",
    title: "Secure Coding Demystified: Best Practices for Developers",
    description:
      "Build a strong reputation for security and reliability, fostering customer trust in your software solutions.",
    date: "17 Sep, 2025",
    author: "Alex Johnson",
    authorImage: authorImg1,
    image: blogImg1,
    intro:
      "In the ever-evolving landscape of cybersecurity, proactive measures are paramount to protecting your software applications and safeguarding your digital assets. One foundational practice is embedding secure coding habits directly into everyday engineering workflows so vulnerabilities are prevented before code ever ships.",
    sectionOneTitle: "Why Secure Coding Starts at Commit Time",
    sectionOneBody:
      "Secure coding is the discipline of writing software resilient to injection, broken access control, unsafe deserialization, and dependency drift. By combining strict input validation, least-privilege defaults, and automated static analysis inside CI pipelines, engineering teams dramatically shrink their attack surface without slowing down delivery.",
    sectionTwoTitle: "Core Practices Every Engineering Team Should Adopt",
    benefits: [
      {
        title: "Early Threat Identification",
        text: "By integrating static analysis and peer security reviews early in the SDLC, you catch vulnerabilities before they reach production, eliminating costly remediation cycles.",
      },
      {
        title: "Cost-Effective Security",
        text: "Addressing flaws during active development is exponentially cheaper than patching live incidents or refactoring deeply coupled modules post-release.",
      },
      {
        title: "Improved Security Posture",
        text: "Consistent validation boundaries and parameterized queries eliminate entire classes of common CVEs across web APIs and microservices.",
      },
      {
        title: "Regulatory Compliance",
        text: "Standards such as PCI DSS, HIPAA, SOC 2, and GDPR increasingly verify secure engineering controls and auditable code review workflows.",
      },
      {
        title: "Collaboration and Knowledge Sharing",
        text: "Shared secure-coding playbooks align developers, AppSec engineers, and operations teams around practical defense patterns.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, we help engineering teams turn secure coding from an annual checklist into an effortless daily habit. Our code audits and hands-on developer training equip your engineers to ship fast and stay resilient.",
      "Ready to elevate your codebase? Contact DuvoTek today to schedule a comprehensive code review or custom developer training workshop.",
    ],
  },
  {
    slug: "post-2",
    title: "Threat Modeling: A Proactive Approach to Safeguarding Your Applications",
    description:
      "Exploring the latest techniques for secure code analysis and vulnerability detection.",
    date: "26 Sep, 2025",
    author: "Arlene McCoy",
    authorImage: authorImg2,
    image: blogImg2,
    intro:
      "In the ever-evolving landscape of cybersecurity, proactive measures are paramount to protecting your software applications and safeguarding your digital assets. One such measure is threat modeling, a structured approach that identifies potential threats and vulnerabilities early in the software development lifecycle (SDLC).",
    sectionOneTitle: "What is Threat Modeling?",
    sectionOneBody:
      "Threat modeling is a systematic process that involves identifying threats, understanding their impact, and devising strategies to mitigate or eliminate those threats. This process involves analyzing the application's architecture, data flows, trust boundaries, and entry points to uncover potential attack vectors and vulnerabilities before implementation begins.",
    sectionTwoTitle: "The Benefits of Threat Modeling",
    benefits: [
      {
        title: "Early Threat Identification",
        text: "By implementing threat modeling early in the SDLC, you can identify potential threats and vulnerabilities before they are introduced into the codebase, reducing the need for costly remediation efforts later.",
      },
      {
        title: "Cost-Effective Security",
        text: "Addressing security concerns during the design phase is generally more cost-effective than fixing vulnerabilities after deployment, as it minimizes extensive refactoring.",
      },
      {
        title: "Improved Security Posture",
        text: "Threat modeling helps you understand your application's attack surface, enabling you to prioritize and implement security controls effectively.",
      },
      {
        title: "Regulatory Compliance",
        text: "Many industry regulations and standards, such as PCI DSS, HIPAA, and GDPR, require organizations to demonstrate proactive security design measures.",
      },
      {
        title: "Collaboration and Knowledge Sharing",
        text: "The threat modeling process encourages collaboration between development, security, and operations teams, fostering a shared understanding of security risks.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, we understand the importance of proactive security measures like threat modeling. Our team of experts guides your engineers through architecture reviews so applications are designed securely from the ground up.",
      "Embrace a proactive approach to software security and safeguard your applications with threat modeling. Contact DuvoTek today to learn more about our assessment and advisory services.",
    ],
  },
  {
    slug: "post-3",
    title: "The Evolving Landscape of Software Security: Trends and Challenges",
    description:
      "Navigating modern cloud-native threat vectors, API sprawl, and automated security defense.",
    date: "01 Oct, 2025",
    author: "Dianne Russell",
    authorImage: authorImg3,
    image: blogImg3,
    intro:
      "Modern software architectures move faster than ever—spanning distributed microservices, third-party APIs, and ephemeral cloud infrastructure. As deployment velocity increases, security leaders must adapt defenses to match emerging attack patterns.",
    sectionOneTitle: "Key Shifts Reshaping Application Security",
    sectionOneBody:
      "From automated credential stuffing against exposed APIs to AI-assisted reconnaissance, adversaries exploit blind spots between rapid product iterations. Building continuous verification into CI/CD pipelines and maintaining real-time visibility across runtime dependencies are no longer optional.",
    sectionTwoTitle: "How Leading Teams Stay Ahead",
    benefits: [
      {
        title: "Continuous Attack-Surface Mapping",
        text: "Maintain an accurate inventory of public endpoints, internal APIs, and shadow integrations as infrastructure evolves.",
      },
      {
        title: "Shift-Left Guardrails",
        text: "Embed lightweight SAST, secret scanning, and dependency checks directly into developer pull requests.",
      },
      {
        title: "Zero-Trust Service Boundaries",
        text: "Enforce strong mTLS, scoped service tokens, and explicit authorization checks between every internal component.",
      },
      {
        title: "Automated Compliance Evidence",
        text: "Capture security test results and sign-offs automatically to stay audit-ready year-round.",
      },
      {
        title: "Continuous Red-Team Validation",
        text: "Pair automated scanning with periodic human-led penetration tests to uncover complex business-logic flaws.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, our research and advisory teams track emerging exploitation techniques daily so your defenses evolve faster than the threat landscape.",
      "Connect with DuvoTek to benchmark your current application security architecture against today's enterprise threat models.",
    ],
  },
  {
    slug: "post-4",
    title: "Secure Software Supply Chain: Mitigating Risks and Ensuring Integrity.",
    description:
      "This title promises to delve into the crucial topic of securing the software supply chain.",
    date: "09 Oct, 2025",
    author: "Theresa Webb",
    authorImage: authorImg4,
    image: blogImg4,
    intro:
      "Every modern application relies heavily on open-source packages, container base images, and automated build pipelines. Protecting your software supply chain ensures that third-party dependencies and CI runners never become an unmonitored backdoor into production.",
    sectionOneTitle: "Understanding Supply Chain Exposure",
    sectionOneBody:
      "Attackers increasingly target build systems, package registries, and maintainer credentials rather than attacking hardened production endpoints directly. Signing artifacts, generating accurate SBOMs, and pinning immutable dependency hashes protect code provenance from developer workstation to cloud deployment.",
    sectionTwoTitle: "Essential Supply Chain Controls",
    benefits: [
      {
        title: "Software Bill of Materials (SBOM)",
        text: "Generate and track machine-readable dependency inventories on every build to respond instantly to new CVEs.",
      },
      {
        title: "Artifact Provenance & Signing",
        text: "Cryptographically sign container images and release bundles so only verified build outputs can deploy.",
      },
      {
        title: "Locked Dependency Trees",
        text: "Pin exact package hashes and mirror vetted dependencies through private registries to prevent typosquatting and tampering.",
      },
      {
        title: "Hardened CI/CD Runners",
        text: "Isolate build environments with ephemeral credentials and least-privilege secret access.",
      },
      {
        title: "Vendor Security Verification",
        text: "Audit third-party SDKs and integrations continuously before granting access to sensitive customer data.",
      },
    ],
    closingParagraphs: [
      "DuvoTek helps engineering organizations audit their CI/CD pipelines, lock down dependency governance, and establish verifiable build integrity.",
      "Protect every link in your software delivery pipeline—reach out to DuvoTek for a tailored supply-chain security review.",
    ],
  },
  {
    slug: "post-5",
    title: "DevSecOps in Practice: Embedding Security Into CI/CD",
    description:
      "Streamlining automated vulnerability checks and developer-friendly guardrails across every release.",
    date: "24 Sep, 2025",
    author: "Theresa Webb",
    authorImage: authorImg5,
    image: blogImg5,
    intro:
      "Security bottlenecks happen when reviews are treated as a late-stage gate right before launch. True DevSecOps integrates fast, actionable security telemetry directly into the tools developers already use every day.",
    sectionOneTitle: "Bridging Velocity and Resilience",
    sectionOneBody:
      "When security feedback arrives inside the pull request within minutes—with clear remediation guidance and zero noisy false positives—engineers fix issues immediately while context is fresh. Security becomes a shared engineering standard rather than a deployment blocker.",
    sectionTwoTitle: "Pillars of Effective DevSecOps",
    benefits: [
      {
        title: "Fast Feedback Loops",
        text: "Run incremental SAST and secret scans on every commit with sub-minute developer feedback.",
      },
      {
        title: "Infrastructure-as-Code Scanning",
        text: "Catch misconfigured IAM roles, open buckets, and insecure network policies before Terraform plans apply.",
      },
      {
        title: "Actionable Triage Rules",
        text: "Prioritize reachable, high-severity vulnerabilities so developers focus on real risk instead of alert fatigue.",
      },
      {
        title: "Golden Path Templates",
        text: "Provide pre-hardened service templates with authentication, logging, and headers baked in by default.",
      },
      {
        title: "Shared Security Metrics",
        text: "Track mean time to remediate alongside deployment frequency so engineering and security share clear goals.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, we partner with DevOps and platform teams to architect seamless security automation tailored to your stack.",
      "Contact DuvoTek to streamline your CI/CD security posture without slowing down product releases.",
    ],
  },
  {
    slug: "post-6",
    title: "Incident Response Preparedness: Strategies for Effective Cyber Resilience",
    description:
      "Building battle-tested detection, containment, and recovery playbooks before an incident hits.",
    date: "07 Oct, 2025",
    author: "Esther Howard",
    authorImage: authorImg3,
    image: blogImg6,
    intro:
      "Even with strong preventative controls, cyber resilience depends on how rapidly an organization detects anomalies, contains blast radius, and restores trusted operations. Preparation before an event defines recovery speed under pressure.",
    sectionOneTitle: "What Separates Resilient Teams",
    sectionOneBody:
      "Well-rehearsed incident response combines centralized telemetry, pre-defined escalation paths, isolated forensic workflows, and regular tabletop exercises. Clear ownership between engineering, security, legal, and communications removes guesswork during critical minutes.",
    sectionTwoTitle: "Building an Effective Response Framework",
    benefits: [
      {
        title: "Centralized Observability",
        text: "Correlate application audit logs, identity events, and cloud telemetry for rapid root-cause investigation.",
      },
      {
        title: "Pre-Authorized Containment Actions",
        text: "Define clear criteria and automation to revoke compromised tokens, rotate keys, and isolate affected workloads.",
      },
      {
        title: "Tabletop Simulations",
        text: "Run realistic breach drills quarterly to stress-test runbooks and cross-team handoffs.",
      },
      {
        title: "Verified Backup Recovery",
        text: "Test immutable backups regularly to guarantee clean, predictable restoration targets.",
      },
      {
        title: "Blameless Post-Incident Reviews",
        text: "Turn every near-miss and drill into concrete architectural hardening items.",
      },
    ],
    closingParagraphs: [
      "At DuvoTek, we help teams design incident readiness playbooks, conduct realistic breach simulations, and harden detection pipelines.",
      "Strengthen your cyber resilience today—reach out to DuvoTek to schedule an incident readiness assessment.",
    ],
  },
];

export const termsData = {
  title: "Terms of Service",
  intro:
    'Welcome to DuvoTek\'s website and online services. By accessing or using our website, services, or any of our digital offerings, you agree to be bound by these Terms of Service ("Terms"). Please read these Terms carefully before using our services.',
  sections: [
    {
      heading: "1. Services",
      body: "DuvoTek provides comprehensive software security solutions, including but not limited to security assessments, secure software development training, and expert consulting services. Our services are designed to help organizations fortify their digital assets and mitigate potential security risks.",
    },
    {
      heading: "2. Intellectual Property",
      body: "All content, materials, and intellectual property rights associated with our services, website, and digital offerings are the exclusive property of DuvoTek or our licensors. You are granted a limited, non-exclusive, non-transferable license to access and use our services for your internal business purposes only.",
    },
    {
      heading: "3. User Responsibilities",
      body: "You agree to use our services in compliance with all applicable laws and regulations. You are solely responsible for the security of your systems, data, and online activities. DuvoTek shall not be liable for any unauthorized access, data breaches, or security incidents resulting from your failure to implement appropriate security measures.",
    },
    {
      heading: "4. Confidentiality",
      body: "DuvoTek respects the confidentiality of your information and adheres to strict non-disclosure agreements. We will not disclose or share any confidential information provided by you without your prior written consent, except as required by law or court order.",
    },
    {
      heading: "5. Limitations of Liability",
      body: "DuvoTek's services are provided \"as is\" without any express or implied warranties. We shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our services, including but not limited to loss of data, revenue, or profits.",
    },
    {
      heading: "6. Indemnification",
      body: "You agree to indemnify, defend, and hold DuvoTek harmless from and against any claims, liabilities, damages, or expenses arising from your use of our services or violation of these Terms.",
    },
    {
      heading: "7. Governing Law",
      body: "These Terms shall be governed by and construed in accordance with the laws of the State of California. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts located in Santa Clara County, California.",
    },
    {
      heading: "8. Modifications",
      body: "DuvoTek reserves the right to modify or update these Terms at any time. The latest version of the Terms will be available on our website, and your continued use of our services after any modifications constitutes your acceptance of the updated Terms.",
    },
  ],
  supportEmail: "support@duvotek.com",
  closingNote:
    "By using DuvoTek's services, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service.",
};

export const privacyData = {
  title: "Privacy Policy",
  intro:
    "At DuvoTek, protecting your privacy and safeguarding your organization's information are central to our mission. This Privacy Policy explains how we collect, use, store, and protect information when you visit our website or engage our security services.",
  sections: [
    {
      heading: "1. Information We Collect",
      body: "We collect information you voluntarily provide when contacting us, applying for roles, or requesting security assessments—such as your name, business email, phone number, company details, and project scope. We also collect minimal technical telemetry required for site reliability and abuse prevention.",
    },
    {
      heading: "2. How We Use Information",
      body: "DuvoTek uses collected information strictly to deliver requested security audits, training, and consulting services, respond to support or career inquiries, improve our platform security, and meet contractual or legal obligations.",
    },
    {
      heading: "3. Data Security & Encryption",
      body: "All client submissions, assessment reports, and communications are protected using industry-standard encryption in transit and at rest, strict role-based access controls, and continuous security monitoring.",
    },
    {
      heading: "4. Confidentiality & NDAs",
      body: "We treat all source code, architecture documentation, and vulnerability findings provided during client engagements under strict mutual non-disclosure obligations and never sell or rent your data to third parties.",
    },
    {
      heading: "5. Data Retention",
      body: "We retain personal and engagement data only for as long as necessary to fulfill the purpose for which it was collected, support ongoing client engagements, or comply with applicable legal requirements.",
    },
    {
      heading: "6. Third-Party Services",
      body: "Where we rely on vetted infrastructure or communication sub-processors to operate our website and services, those partners are bound by strict data processing agreements and equivalent security standards.",
    },
    {
      heading: "7. Your Privacy Rights",
      body: "Depending on your jurisdiction, you may request access to, correction of, or deletion of your personal information held by DuvoTek at any time by contacting our privacy team.",
    },
    {
      heading: "8. Policy Updates",
      body: "DuvoTek may update this Privacy Policy periodically to reflect evolving practices or regulatory standards. Any updates will be posted promptly on this page.",
    },
  ],
  supportEmail: "support@duvotek.com",
  closingNote:
    "If you have any questions about how DuvoTek handles your data, please reach out to our security and privacy team.",
};
