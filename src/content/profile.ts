// Experience, expertise and about copy. Responsibilities match the résumé; nothing here is invented.

export type Role = {
  title: string;
  period: string;
  start: string; // ISO for <time>
  end?: string;
  type: string;
  summary: string;
  points: string[];
};

export const experience: { company: string; location: string; roles: Role[] } = {
  company: "Codebucket Solutions Private Limited",
  location: "India",
  roles: [
    {
      title: "Software Development Engineer-I (Frontend)",
      period: "June 2025 — Present",
      start: "2025-06",
      type: "Full-time",
      summary:
        "Promoted from intern. I own frontend features on production applications used by several kinds of users: institutes and board staff, brands and influencers, mentors and students.",
      points: [
        "Own global state with Redux Toolkit and RTK Query across 4 enterprise applications: authentication, dashboard data, API caching and server state.",
        "Set shared component standards with Material UI, Tailwind CSS and SCSS Modules, improving consistency and reducing duplicated code across projects.",
        "Integrate REST APIs and Razorpay and Cashfree payments with error handling, loading states and secure token management.",
        "Work in Agile sprints with backend engineers, QA and product to ship features and resolve production issues.",
        "Mentor interns on React practices and component architecture through code reviews and pair programming.",
      ],
    },
    {
      title: "Frontend Intern",
      period: "September 2024 — May 2025",
      start: "2024-09",
      end: "2025-05",
      type: "Internship",
      summary: "Joined the frontend team and shipped features on client applications alongside senior developers.",
      points: [
        "Built responsive React components and integrated REST APIs with Axios.",
        "Implemented JWT authentication and role-based protected routes across multiple applications.",
        "Added Formik, Yup and Zod validation to multi-step application workflows.",
        "Debugged and shipped features with senior developers, leading to promotion to SDE-I.",
      ],
    },
  ],
};

export const expertise: { label: string; note: string; items: string[] }[] = [
  { label: "Core", note: "The fundamentals everything else sits on.", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  { label: "Frontend", note: "Frameworks I ship production work in.", items: ["React.js", "Next.js", "Vite", "React Router", "Code splitting & lazy loading"] },
  {
    label: "State management",
    note: "Predictable client and server state.",
    items: ["Redux Toolkit", "RTK Query", "React Query", "Context API"],
  },
  { label: "Styling", note: "Design systems and responsive layout.", items: ["Tailwind CSS", "Material UI", "SCSS Modules", "Responsive design"] },
  {
    label: "API integration",
    note: "Reliable data flow between UI and backend.",
    items: ["REST APIs", "Axios", "Caching", "Error handling", "Socket.IO", "JWT, OTP & RBAC", "Razorpay & Cashfree"],
  },
  {
    label: "Forms & validation",
    note: "Long workflows that stay understandable.",
    items: ["Formik", "React Hook Form", "Zod", "Yup"],
  },
  { label: "Tools", note: "Daily workflow.", items: ["Git", "GitHub", "GitLab", "Postman", "Jira", "Figma", "VS Code", "Code review", "Agile (Scrum)"] },
];

export const about = {
  paragraphs: [
    "I'm a frontend engineer at Codebucket Solutions, where I joined as an intern in September 2024 and became a Software Development Engineer-I in June 2025. Most of my work is on production applications where several kinds of users share one product: an education board and its schools, citizens applying to government departments, brands and influencers, school administrators, mentors and students, and the back-office staff of a pharmaceutical distributor.",
    "That shapes how I build. Each role should see only what it needs. Long forms should guide people one step at a time and explain what's wrong before they submit. Every API call deserves a real loading and error state, and a dropped connection should never look like a logout.",
    "I care about the parts of a product people don't notice when they work: consistent components, predictable state with Redux Toolkit and RTK Query, layouts that hold up on any screen. I'm now looking for a Frontend, React or Next.js role on a team that takes product quality as seriously as shipping.",
  ],
  principles: [
    { title: "Clarity over cleverness", detail: "Code and interfaces that the next person understands quickly." },
    { title: "States are features", detail: "Loading, empty, error and offline states get designed, not left to chance." },
    { title: "Built to be maintained", detail: "Reusable components and one source of truth for data." },
  ],
};

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Presidency College, Bengaluru",
  university: "Bengaluru City University",
  period: "2021 — 2024",
  detail: "CGPA 8.2 / 10",
};

export const certifications = [
  { name: "IoT Program Certificate", issuer: "KPMG India", date: "Mar 2024" },
  { name: "Career Essentials in Generative AI", issuer: "Microsoft & LinkedIn", date: "Sep 2023" },
];

// Smaller work outside the six case studies: personal projects and a client website.
export const moreWork: {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  screenshot?: { src: string; alt: string; width: number; height: number };
}[] = [
  {
    title: "Task Tracker",
    kind: "Personal · Frontend",
    description: "Role-based task tracker with Admin and Developer dashboards, a drag-and-drop task board and progress charts.",
    stack: ["React", "Redux Toolkit", "react-beautiful-dnd", "Chart.js", "JSON Server"],
    links: [{ label: "Code", href: "https://github.com/sunnykumar-devhub/TaskTracker" }],
    screenshot: {
      src: "/images/task-tracker.webp",
      alt: "Task Tracker developer board with tasks in To Do, In Progress, and Done columns",
      width: 1280,
      height: 710,
    },
  },
  {
    title: "Sujan Singh Investment Advisory",
    kind: "Website · Codebucket",
    description: "Marketing website for a SEBI-registered investment adviser.",
    stack: ["Next.js"],
    links: [{ label: "Live site", href: "https://sujansingh.in" }],
  },
  {
    title: "SSR Styles",
    kind: "Personal · Full-stack",
    description:
      "Fashion e-commerce project in three repos: a React storefront with cart and auth, a React admin panel for products, and a Node.js API with JWT auth and image uploads.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    links: [
      { label: "Storefront", href: "https://github.com/sunnykumar-devhub/SSR_Frontend" },
      { label: "Admin", href: "https://github.com/sunnykumar-devhub/SSRAdmin" },
      { label: "API", href: "https://github.com/sunnykumar-devhub/SSRStyles" },
    ],
  },
];
