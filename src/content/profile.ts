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
  { label: "Frontend", note: "Frameworks I ship production work in.", items: ["React.js", "Next.js", "Vite", "React Router"] },
  {
    label: "State management",
    note: "Predictable client and server state.",
    items: ["Redux Toolkit", "RTK Query", "React Query", "Context API"],
  },
  { label: "Styling", note: "Design systems and responsive layout.", items: ["Tailwind CSS", "Material UI", "SCSS"] },
  {
    label: "API integration",
    note: "Reliable data flow between UI and backend.",
    items: ["REST APIs", "Axios", "Caching", "Error handling", "Socket.IO"],
  },
  {
    label: "Forms & validation",
    note: "Long workflows that stay understandable.",
    items: ["Formik", "React Hook Form", "Zod", "Yup"],
  },
  { label: "Tools", note: "Daily workflow.", items: ["Git", "GitHub", "Figma", "VS Code"] },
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
