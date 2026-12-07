// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Milad Bahramzadeh",
  role: "Frontend Web Developer",
  location: "Shiraz, Iran",
  email: "milad.bhzz@gmail.com",
  github: "https://github.com/miladxyz",
  resumePdf: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Milad-Bahramzadeh-Resume.pdf`,
  websites: [
    { label: "candledecoder.com", href: "https://candledecoder.com" },
    { label: "yadmad.com", href: "https://yadmad.com" },
  ],
  tagline: "Clean code, performance, and product thinking.",
  summary:
    "My sweet spot is where clean code, performance, and product thinking meet. With a Bachelor's in IT and 7 years of experience building web interfaces in React.js, Next.js, and TypeScript, I've grown from mobile development into frontend engineering, remote Agile teams, and founding two products of my own. I bring this mix to ship fast, well-tested, user-friendly web applications.",
  stats: [
    { value: "7+", label: "Years building for the web" },
    { value: "2", label: "Products founded" },
    { value: "100%", label: "Remote-ready" },
  ],
};

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  blurb?: string;
  href?: string;
  points: string[];
  tags?: string[];
};

export const experience: Job[] = [
  {
    company: "Candle Decoder",
    role: "Founder & Web Developer",
    period: "Present",
    location: "Netherlands",
    blurb: "Forex trading education brand and YouTube channel (@candledecoder)",
    href: "https://candledecoder.com",
    points: [
      "Created a trading education brand focused on price action and the US30 (Dow Jones) index.",
      "Design, build, and run the brand's website and content pipeline end to end.",
    ],
    tags: ["Next.js", "Payload CMS", "Vercel"],
  },
  {
    company: "Yadmad",
    role: "Founder & Frontend Developer",
    period: "Present",
    location: "Iran",
    blurb: "Spaced-repetition flashcard platform for Persian-speaking students",
    href: "https://yadmad.com",
    points: [
      "Building a flashcard platform localized for Persian-speaking students, with full right-to-left (RTL) support.",
      "Handle product design, frontend development, and launch as part of a small team.",
    ],
    tags: ["Next.js", "TypeScript", "RTL", "MongoDB"],
  },
  {
    company: "Doctoreto",
    role: "Frontend Web Developer",
    period: "March 2022 – November 2022",
    location: "Iran",
    points: [
      "Built high-performance frontend features with React.js and Next.js to streamline user workflows.",
      "Optimized existing applications, reducing load times and improving rendering efficiency.",
      "Contributed to sprint planning and code reviews in an Agile team.",
    ],
    tags: ["React", "Next.js", "Performance"],
  },
  {
    company: "Airin Media (Postpace)",
    role: "Frontend Web Developer",
    period: "October 2019 – 2023",
    location: "France · Remote",
    points: [
      "Built and maintained responsive web interfaces in React.js, using Redux and TypeScript for maintainable, type-safe code.",
      "Took part in the product's migration from React to Next.js, improving performance and rendering efficiency.",
      "Wrote end-to-end and integration tests with Playwright and Cypress.",
      "Consumed GraphQL APIs and styled interfaces with HTML/CSS, styled-components, and Tailwind CSS.",
      "Refactored legacy code and adopted modern best practices to improve scalability.",
      "Worked fully remotely during COVID-19 with designers, backend developers, and product managers, planning sprints and running code reviews in Jira with Git workflows and the Atlassian Team Playbook.",
    ],
    tags: ["React", "Next.js", "Redux", "GraphQL", "Playwright", "Cypress"],
  },
  {
    company: "Sinamin",
    role: "Mobile Developer (Android & iOS)",
    period: "2016 – 2017",
    location: "Iran",
    points: [
      "Developed mobile apps for Android and, in Swift, for iOS alongside university studies.",
    ],
    tags: ["Android", "Swift", "iOS"],
  },
];

export const projects = [
  {
    name: "Candle Decoder",
    href: "https://candledecoder.com",
    kind: "Founder · Trading education",
    description:
      "A price-action trading education brand focused on the US30 (Dow Jones) index — website, content pipeline, and YouTube channel built and run end to end.",
    tags: ["Next.js", "Payload CMS", "Content pipeline"],
  },
  {
    name: "Yadmad",
    href: "https://yadmad.com",
    kind: "Founder · EdTech",
    description:
      "A spaced-repetition flashcard platform for Persian-speaking students, designed right-to-left from the ground up.",
    tags: ["RTL / Persian", "Spaced repetition", "Product design"],
  },
];

export const education = {
  degree: "Bachelor's in Information Technology",
  school: "Shiraz University, Iran",
  period: "2014 – 2018",
};

export const tools = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Redux",
  "GraphQL",
  "Tailwind CSS",
  "styled-components",
  "Playwright",
  "Cypress",
  "Payload CMS",
  "MongoDB",
  "Git",
  "Jira",
  "Vercel",
];

export const skills = [
  "Frontend Development",
  "Responsive Design",
  "Component Architecture",
  "Performance Optimization",
  "End-to-End Testing",
  "API Integration",
  "RTL/Persian Localization",
  "Agile/Scrum",
  "Code Review",
  "Remote Collaboration",
  "Mobile Development (Android, Swift)",
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Persian", level: "Native" },
];
