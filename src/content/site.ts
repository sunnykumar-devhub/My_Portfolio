// Site-wide identity and links. Keep these in step with the résumé and LinkedIn.

export const site = {
  name: "Sunny Kumar",
  designation: "Software Development Engineer-I (Frontend)",
  shortTitle: "Frontend Developer (SDE-I)",
  company: "Codebucket Solutions Private Limited",
  companyShort: "Codebucket Solutions",
  location: "Bengaluru, India",
  // Production domain from the previous portfolio's configuration. Never localhost.
  url: "https://sunnykdev.vercel.app",
  title: "Sunny Kumar | Frontend Developer — React, Next.js & TypeScript",
  description:
    "Sunny Kumar is a Frontend Developer (SDE-I) in Bengaluru building responsive, scalable web applications with React.js, Next.js and TypeScript, from multi-role dashboards to government registration portals.",
  email: "sunnykumar91728@gmail.com",
  resume: {
    href: "/Sunny_Kumar_Resume.pdf",
    filename: "Sunny_Kumar_Resume.pdf",
  },
  socials: {
    github: { label: "GitHub", handle: "sunnykumar-devhub", href: "https://github.com/sunnykumar-devhub" },
    linkedin: {
      label: "LinkedIn",
      handle: "in/sunnykumar-devhub",
      href: "https://www.linkedin.com/in/sunnykumar-devhub",
    },
    x: { label: "X", handle: "@thesunnyk", href: "https://x.com/thesunnyk" },
  },
} as const;

export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
