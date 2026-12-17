// Case-study content. Every claim here was checked against one of:
//   - the codebases themselves (BSSB, Influency, Education Connect, Order Management System,
//     Abhiyan Basera, Land Conversion Portal) and their master project documents, with first-person claims and commit
//     counts checked against git authorship,
//   - the résumé (public/Sunny_Kumar_Resume.pdf) and the previous portfolio's verified data.
// The production apps are client work under confidentiality, so the visuals are labelled
// schematics, never presented as screenshots. Do not add metrics the résumé does not state.

export type VisualKind = "registration" | "dashboard" | "lms" | "reorder" | "public-portal" | "workflow";

export type Project = {
  slug: string;
  index: string;
  title: string;
  fullTitle: string;
  category: string;
  sector: string;
  summary: string;
  /** Three short lines for the homepage card. */
  highlights: string[];
  role: string;
  /** Team shape, shown in the case-study meta. */
  team?: string;
  stack: string[];
  visual: VisualKind;
  intro: string;
  /** Verified counts. Each figure must have a stated counting rule in statsNote. */
  stats?: { value: string; label: string }[];
  statsNote?: string;
  context: string;
  problem: string;
  /** A highlighted key decision. */
  callout?: { label: string; title: string; body: string };
  responsibilities: string[];
  /** Honest attribution: what on this project is not mine. */
  credits?: string;
  architecture: { title: string; detail: string }[];
  workflows: { title: string; detail: string }[];
  challenges: {
    title: string;
    problem: string;
    approach: string;
    /** Why it mattered. */
    stakes?: string;
    tradeoff?: string;
    outcome?: string;
  }[];
  decisions: { decision: string; why: string }[];
  implementation: string[];
  /** Only outcomes stated on the résumé or observable in the code. Omitted rather than estimated. */
  results: string[];
  /** What I'd do differently. */
  reflection?: string[];
  learnings: string[];
  /** Shown under the visuals. */
  confidentiality: string;
  seoDescription: string;
};

export const projects: Project[] = [
  {
    slug: "bssb",
    index: "01",
    title: "BSSB",
    fullTitle: "Bihar Sanskrit Shiksha Board Portal",
    category: "Exam Registration & Admin Platform",
    sector: "GovTech · Education board",
    summary:
      "The live portal of Bihar's Sanskrit education board: a bilingual public site, a dashboard where schools register students for the Madhyama exam and pay online, and an admin suite for content, offline registrations and statewide reports. I was the primary frontend engineer.",
    highlights: [
      "Madhyama exam registration with conditional validation for every applicant type",
      "Payment hand-off with success, failure and retry pages that check each transaction",
      "Statewide registration report with smart search and filtered CSV export",
    ],
    role: "Frontend Engineer · primary frontend contributor",
    team: "Primary contributor among six engineers",
    stack: ["Next.js 16", "React 19", "Redux Toolkit", "RTK Query", "Formik", "Yup", "SCSS Modules", "Docker", "SonarQube"],
    visual: "registration",
    intro:
      "The Bihar Sanskrit Shiksha Board is the statutory board for Sanskrit school education in Bihar, and this is its live portal at bssb.bihar.gov.in. One address serves three audiences: citizens reading notices and policies, Sanskrit schools registering students for the Madhyama exam, and board staff running content, offline registrations and reporting. I built most of the school dashboard, the registration and payment flows, session handling, and the whole admin reporting and offline-registration suite.",
    stats: [
      { value: "102", label: "Commits of 185, the most of anyone" },
      { value: "34", label: "Page routes" },
      { value: "40", label: "API operations integrated" },
      { value: "3", label: "Roles: public, school, admin" },
      { value: "9", label: "Product modules" },
      { value: "3", label: "Registration flows: school, offline, edit" },
    ],
    statsNote:
      "Counted from the repository and its git history: commits on the main branch including merges, route files under pages/, and API operations the app actually calls (three commented-out library endpoints and one unused path left out). The project has no automated test suite, so there are no test figures, and no traffic or load-time numbers, because none were measured.",
    context:
      "Sanskrit schools in Bihar are either approved or proposed, and a proposed school must sit under a district nodal school. Each year they register students for the Madhyama exam, and the board has to reconcile online fee payments with forms that still arrive on paper at its office.",
    problem:
      "One form had to cover regular, private and former students, Indian and foreign nationals, applicants with disabilities, names in English and Devanagari, and nodal-school mapping, then hand off to a payment gateway and come back knowing whether the fee was paid. Route protection runs where only cookies are visible while the app reads Redux and local storage, so an expired session could bounce users between pages. And board staff needed to slice thousands of registrations across the state without the table slowing down.",
    callout: {
      label: "The decision I'd defend",
      title: "One place decides a session is over",
      body: "Next.js middleware guards routes by role, and it can only read cookies. Every screen reads Redux and local storage. When a token expired the two disagreed, and users could bounce between the home page and a dashboard. I put one interceptor in front of every API call: on a 401, or a 400 that says the token expired, it clears storage, cookies and the whole Redux tree at once and opens a session-expired dialog. Clearing local storage anywhere in the app also removes the auth cookies, so no code path can leave the edge and the client out of step.",
    },
    responsibilities: [
      "Built most of the school dashboard: contacts, nodal-school mapping for proposed schools and the multi-section Madhyama registration form.",
      "Built the payment hand-off and the success, failure and retry pages that look up each transaction by its ID.",
      "Built session handling: role-based middleware, the expiry interceptor and the session-expired dialog.",
      "Built the admin notifications, gallery, media upload and institutions modules, and fixed policy pagination.",
      "Built the statewide registration report: KPI cards, date range, filters, smart search and CSV export.",
      "Built offline registration, offline fee confirmation and the edit flow for online and offline records.",
      "Upgraded the app to Next.js 16 and Node 24, cleared SonarQube findings and ran stage-to-production releases.",
    ],
    credits:
      "Teammates scaffolded the repository and built the early public pages and the language switcher, and DevOps colleagues own the pipelines and servers. The backend, database and payment gateway belong to other teams. Everything I claim on this page is backed by my commits.",
    architecture: [
      {
        title: "Thin routes, smart containers",
        detail: "34 page files hand off to containers that own data and form state, while components stay presentational.",
      },
      {
        title: "Two layers of access",
        detail:
          "Middleware redirects by role before a page renders, and a client guard checks whether a school is eligible for exam registration. The backend still authorises every request.",
      },
      {
        title: "One RTK Query slice",
        detail: "Seven endpoint modules inject into one API slice, so every call sends the token and passes through the same expiry interceptor.",
      },
      {
        title: "Drafts that survive a refresh",
        detail: "The registration draft is merged into Redux section by section and persisted, so one section's update never clobbers another's.",
      },
      {
        title: "RPC-style backend",
        detail: "Nearly every call is a POST carrying a program code or dropdown type, so each operation maps to one named hook.",
      },
      {
        title: "Exam windows as flags",
        detail: "Online registration and repayment switch off when the window closes, without deleting tested code.",
      },
    ],
    workflows: [
      { title: "Publish", detail: "Board staff publish notices, policies and gallery photos that appear on the public site." },
      { title: "Register", detail: "Eligible schools fill the Madhyama form, upload photo, signature and documents, and preview it under the principal's declaration." },
      { title: "Pay", detail: "The browser hands off to the payment gateway and returns to a success or failure page that checks the transaction." },
      { title: "Report", detail: "Admins filter statewide registrations, edit records, enter offline forms and export CSV." },
    ],
    challenges: [
      {
        title: "One form, many kinds of applicant",
        problem:
          "Regular, private and former students; Indian and foreign nationals; applicants with disabilities; names in English and Devanagari; proposed schools that need a nodal school. A flat form would ask everyone everything.",
        approach:
          "Conditional Yup rules: Indian nationals give a 12-digit Aadhaar number, others give a country and ID; former students give their registration year; private students must attach a PDF; a disability answer of yes needs at least one detail. The seven compulsory subjects are pre-filled and locked, and districts cascade into sub-divisions.",
        stakes: "This is exam registration. An incomplete record can stop a student sitting the exam.",
        tradeoff:
          "The same sections exist in three places: school registration, offline entry and admin edit. Folding them into one configurable form is the refactor I'd do first.",
        outcome: "Each applicant only sees, and only has to fill in, what applies to them.",
      },
      {
        title: "Knowing whether a fee was paid",
        problem:
          "Payment happens on the gateway's page. The app only gets the user back with a transaction ID in the URL, and offline registrations are paid at the board office.",
        approach:
          "Success and failure pages look up the transaction by its ID before showing its status, and failure offers a retry. Online and offline records use separate payment lookups, and an admin who tries to edit or repay an offline record from the main report is sent to the offline list instead.",
        stakes: "Fee status decides whether a registration counts.",
        tradeoff: "Card and UPI details never touch the frontend, so every payment state depends on the backend's status call.",
        outcome: "Online and offline payments sit side by side in one report, and a failed payment can be retried.",
      },
      {
        title: "Statewide data without a slow table",
        problem:
          "Admins filter thousands of registrations by mode, school status, payment status and district, need to find one student fast, and want to export exactly what they filtered.",
        approach:
          "The table pages on the server, ten rows at a time, with filters sent as structured tuples. One search box classifies its input: 12 digits is an Aadhaar number, 10 digits a mobile number, anything else a registration number. Export runs a second query, skipped until someone clicks, with the same filters, and builds the CSV in the browser.",
        tradeoff: "Export pulls the whole filtered set into browser memory. At larger volumes it belongs in a streaming backend endpoint.",
        outcome: "KPI cards, filters, search, edit and export all work from one screen.",
      },
    ],
    decisions: [
      {
        decision: "Read the search input instead of adding three boxes",
        why: "Admins paste whatever identifier they have, and its format already says what it is.",
      },
      {
        decision: "Switch exam windows off with a flag",
        why: "When registration closed, online registration and repayment were turned off without deleting tested code, ready for the next cycle.",
      },
      {
        decision: "Fetch the export only on demand",
        why: "The full dataset is requested only when someone clicks Export, so browsing stays light.",
      },
    ],
    implementation: [
      "Conditional Yup rules across student category, nationality, disability and school type.",
      "District to sub-division cascade that refetches only when the district changes.",
      "A deep-merge reducer, so multi-section forms dispatch partial updates safely.",
      "Hydration-safe rendering for anything that reads storage or the clock.",
      "Printable registration forms from the school list, payment pages and admin report.",
      "A blocking SonarQube quality gate on every pull request.",
    ],
    results: [
      "Live at bssb.bihar.gov.in for public visitors, schools and board staff.",
      "Online Madhyama registration for 2026 was built and then switched off by feature flag when the registration window closed.",
      "102 of 185 commits on the main branch, the largest share of anyone on the repository.",
    ],
    reflection: [
      "Write tests. The repository has none, and the conditional validation and the filter builder are exactly the code that needs them.",
      "Build the registration form once. Three near-copies drift apart; one configurable form wouldn't.",
      "Declare every cache tag up front, so mutations refresh lists without manual refetches.",
    ],
    learnings: [
      "When two layers read session state from different places, keep them in sync at one chokepoint, not on every screen.",
      "Exam software runs on deadlines. Plan for features that switch off, not just ones that ship.",
      "A search box that understands its input beats a form full of filters.",
    ],
    confidentiality:
      "Illustrative schematic. Student records, school data and payment details are confidential and are not shown.",
    seoDescription:
      "Case study: Sunny Kumar's frontend work on the live Bihar Sanskrit Shiksha Board portal: Madhyama exam registration with conditional validation, payment verification, session handling and a statewide admin report.",
  },
  {
    slug: "influency-dashboard",
    index: "02",
    title: "Influency",
    fullTitle: "Influency — influencer marketing platform",
    category: "Multi-Role SaaS Platform",
    sector: "MarTech · Two-sided marketplace",
    summary:
      "The frontend of a three-role marketplace connecting businesses with Instagram creators: Meta OAuth onboarding, up-front Cashfree payments and admin-moderated chat, on one RTK Query cache over 222 endpoints.",
    highlights: [
      "One RTK Query cache over 222 endpoints, guarded by a build-time validator I wrote",
      "A session layer that never logs users out over a network blip or a permission 401",
      "Deployment recovery, so open tabs survive a release instead of white-screening",
    ],
    role: "Frontend Engineer · one of two core engineers",
    team: "Two core frontend engineers",
    stack: [
      "React 19",
      "React Compiler",
      "Vite (Rolldown)",
      "React Router 7",
      "Redux Toolkit",
      "RTK Query",
      "SCSS Modules",
      "Formik + Yup",
      "Socket.IO",
      "Cashfree",
      "Docker + nginx",
    ],
    visual: "dashboard",
    intro:
      "Influency connects businesses with Instagram creators for paid campaigns. Businesses publish and pay for campaigns, creators apply and deliver content, and platform admins vet both sides, set commission and release payouts. I'm one of the two core engineers on the frontend, the browser application all three roles use.",
    stats: [
      { value: "459", label: "React components" },
      { value: "91", label: "Routes, 85 lazy-loaded" },
      { value: "222", label: "API endpoints in one cache" },
      { value: "3", label: "User roles" },
    ],
    statsNote:
      "Counted from the repository: components are .jsx files, routes are route-table entries, endpoints are RTK Query definitions. No user or revenue figures appear because none are in the codebase.",
    context:
      "Three very different users share one single-page app, built against a backend that is a separate, still-evolving service. Three things make the product more than a listings board: creator audience data comes from Meta's official API rather than self-report, money is taken before work starts, and both sides pass an admin approval gate before they can transact.",
    problem:
      "Most of the hard problems sat at the boundaries. The API returns HTTP 401 both for an expired session and for a permission the user simply doesn't have. Nearly every endpoint is POST, reads included, so the HTTP method can't say what is safe to retry. Deployments replace code-split chunks under open tabs. And creator signup leaves the app for Meta's consent screen, then has to resume correctly, even when iOS opens the redirect in a brand-new tab.",
    responsibilities: [
      "Designed the API error classifier and retry policy that decide when a failure may end a session and what may be retried.",
      "Built the deployment-recovery path: a lazy-import retry, a build-version watcher, and nginx rules that make a missing chunk detectable.",
      "Wrote a build-time validator that parses every endpoint module and fails the build on a duplicate name or an orphaned hook.",
      "Built the Instagram connection logic for creator signup, including callback-identity checks and recovery across refresh, Back and new tabs.",
      "Built campaign publishing with a client idempotency key, and payment confirmation read from payment records rather than the redirect URL.",
      "Authored the deployment nginx configuration and its Content-Security-Policy.",
      "Worked across the Business, Creator and Admin workspaces, including the cross-tab role lock.",
    ],
    credits:
      "Team project. The challenges below come from files I created, checked against the git history. The container's runtime-configuration injector was written by a DevOps teammate; I built on it.",
    architecture: [
      {
        title: "One cache for all server state",
        detail:
          "A single RTK Query slice with 222 injected endpoints and 22 cache tag types. Mutations declare what they invalidate. The only hand-written Redux slice is authentication.",
      },
      {
        title: "A build-time registry guard",
        detail:
          "A Vite plugin parses every endpoint module with Babel and fails the build on a duplicate endpoint name, an orphaned hook or a dynamically declared endpoint, so 46 files can share one slice safely.",
      },
      {
        title: "Role-owned routing",
        detail:
          "Every route passes one wrapper: authentication, then role ownership, then account status. The role comes from the session, never from the URL, and each route has its own error boundary.",
      },
      {
        title: "Decisions in pure modules",
        detail:
          "Route guards, error classification, retry policy, campaign status and payment verification hold no React and no I/O, so each rule lives in one place and is easy to reason about.",
      },
      {
        title: "Real-time only where it's real",
        detail:
          "Socket.IO pushes chat messages, edits and deletions. Permissions and the build version are polled, and nothing that polls is described as live.",
      },
      {
        title: "Build once, deploy anywhere",
        detail:
          "Configuration is injected when the container starts, so staging and production run the same image, served by nginx with a strict CSP.",
      },
    ],
    workflows: [
      {
        title: "Creator onboarding",
        detail: "WhatsApp OTP, profile, Meta OAuth and a profile confirmation. Resumes after a refresh, Back, or a redirect into a new tab.",
      },
      {
        title: "Business",
        detail: "Sign up, add GST and PAN, pass admin approval, then publish a campaign and pay up front or per creator.",
      },
      {
        title: "Delivery",
        detail: "Creators apply with two explicit consents, submit their content, and are paid out by an admin.",
      },
      {
        title: "Admin",
        detail: "Vet both sides through an onboarding tracker, set commission, release payouts and moderate chat.",
      },
    ],
    challenges: [
      {
        title: "The loading state the browser refused to paint",
        problem:
          "Clicking Connect Instagram submits a form to Meta. Setting a loading state and submitting in the same tick produced no spinner: Chrome stops committing frames once a top-level navigation is pending. React re-rendered and the DOM updated, so every tool said it worked, but the screen never changed.",
        stakes: "It was the riskiest step of the creator signup funnel, and it looked broken.",
        approach:
          "Split the click and the navigation across frames: set the state, then submit after two animation frames, with a 150 ms timer fallback for background tabs where animation frames may never fire. A guard makes sure only one path runs.",
        tradeoff:
          "Each hand-off waits up to about 150 ms. The moment the browser is genuinely between documents still belongs to the browser; this narrows the blank gap rather than removing it.",
        outcome:
          "The navigation request was measured firing 439 ms after the click, after the loader had painted, on desktop and at 390 px.",
      },
      {
        title: "A 401 that meant two opposite things",
        problem:
          "The API returns 401 for an expired session and also for a valid session calling something its role can't do. A malformed token returns 400. \"Log out on 401\" would have thrown out any restricted user who clicked an action outside their role.",
        stakes:
          "An earlier \"several failures means log out\" heuristic had already been signing people out during Wi-Fi switches and VPN changes.",
        approach:
          "One classifier sorts every failure into six categories, using narrow, exact phrases for session death. Only authentication and account-state failures may end a session; network, server and unknown errors never do. All counting and thresholds were removed.",
        tradeoff:
          "It matches human-readable messages, so a reworded backend message would change behaviour silently. I documented the coupling and the durable fix: a stable error-code contract.",
        outcome: "Transient failures no longer end sessions, and permission denials appear as messages instead of logouts.",
      },
      {
        title: "Deciding what is safe to retry",
        problem:
          "197 of the 222 endpoints are POST, reads included, so the HTTP method can't tell a safe replay from a double charge.",
        approach:
          "Use RTK Query's own endpoint type instead. Only queries retry, only on network or server failures, with 1 s, 3 s and 6 s backoff and an early exit on abort. Queries time out at 30 s; mutations, which include uploads and payments, never do.",
        tradeoff:
          "A failed mutation surfaces immediately even if it succeeded on the server. Campaign publishing sends a client idempotency key for exactly that case; other mutations rely on disabled buttons.",
        outcome: "A backend waking from idle reads as loading rather than an error, and nothing that moves money is replayed.",
      },
      {
        title: "Three roles, one browser, no transactions",
        problem:
          "localStorage is shared by every tab. Signing in as a second role in a new tab silently repointed the first tab's token: admin screens sending business requests.",
        approach:
          "A cross-tab role lock with a 15 s heartbeat, a 60 s staleness window and a 150 ms claim-and-re-read to catch two tabs claiming at once. The marker holds a random tab id and a timestamp, never an identity or a credential.",
        tradeoff:
          "The constants balance evicting a slow tab against how long a closed tab blocks a role switch.",
        outcome: "One active account per role per browser, with a clear notice instead of crossed sessions.",
      },
      {
        title: "The deploy that broke every open tab",
        problem:
          "The app splits into 195 chunks. A deploy replaces them, an open tab navigates, and its chunk is gone. A default SPA config answers the missing file with HTML, so the browser reports a syntax error instead of a load failure.",
        approach:
          "Four layers: nginx returns a real 404 for assets and never caches one; the lazy-import wrapper catches chunk errors and holds the loading state while the page reloads; a watcher compares the running build id with the deployed one; and the error boundary says a newer version is available instead of \"something went wrong\".",
        tradeoff:
          "The reload is guarded twice, by a URL marker and session storage, so a genuinely broken build gives up after one attempt rather than looping.",
        outcome: "Releases no longer white-screen open tabs.",
      },
      {
        title: "A strict CSP and a third party that injects styles",
        problem:
          "The CSP forbids inline script, but Google Sign-In injects style elements that can't be nonce-tagged, and a boot loader would normally need an inline script. Development runs without a CSP, so breakage would only appear in the container.",
        approach:
          "Allowed inline styles only on style-src-elem, the narrowest directive Google needs; kept script-src strict and blocked inline event handlers; and made the boot loader CSS-only.",
        outcome: "The app runs under a strict CSP with no inline scripts.",
      },
    ],
    decisions: [
      {
        decision: "Put the rules in pure, tested modules",
        why: "Guards, error classification, retry, campaign status and payment checks are plain functions, so each rule is defined once and nothing else in the app second-guesses them.",
      },
      {
        decision: "Never trust the redirect",
        why: "Payment status comes from the payment record matched by order id, and OAuth callback parameters never change session state. Both arrive in URLs the user controls.",
      },
      {
        decision: "Write the reasoning next to the code",
        why: "Each hard decision carries a comment saying what was observed and what was rejected, so the next engineer doesn't reintroduce the bug.",
      },
      {
        decision: "Enforce constraints at build time",
        why: "The endpoint validator catches broken API definitions that would otherwise only show up in production.",
      },
    ],
    implementation: [
      "Error classifier with six categories; only two may end a session.",
      "Query-only retry with backoff, aware of aborts, and a 30 s query timeout.",
      "Build-time endpoint validator built on @babel/parser.",
      "Idempotency key reused across publish retries, plus a payment lock against double clicks.",
      "Payment verification against records, absorbing inconsistent status spellings in one place.",
      "Instagram callbacks must match the stored signup attempt; recovery data expires after 30 minutes.",
      "Signup recovery stored in both session and local storage, so an iOS new-tab redirect still resumes.",
      "Error boundaries keyed by route, with role-aware links back home.",
    ],
    results: [
      "ESLint is clean across the application source.",
      "The deferred-paint fix was measured: the hand-off request fires 439 ms after the click, after the loader has painted.",
      "The Content-Security-Policy is strict, and the source contains no dangerouslySetInnerHTML.",
      "Network blips and permission denials no longer end sessions.",
    ],
    reflection: [
      "Run the release gate in CI. The project has a thorough verify script covering lint, unit, end-to-end, audit and build, but no pipeline runs it.",
      "Add production error reporting. Today a crash is seen only by the person who hit it.",
      "Replace phrase matching with a backend error-code contract. It is the most fragile coupling in the system.",
      "Type the API response layer first, rather than attempting a full TypeScript migration.",
    ],
    learnings: [
      "When every tool says it works and the screen says otherwise, the rule you're missing usually belongs to the browser.",
      "Defensive frontend code is often a symptom. Each shim here is also an argument for fixing the API contract.",
      "A build-time check that encodes a constraint is worth more than a comment that describes it.",
      "Error copy is engineering. \"A newer version is available\" and \"something went wrong\" trigger the same reload and land completely differently.",
    ],
    confidentiality:
      "Illustrative schematic. The production dashboards contain business and creator data, so no real screens are shown.",
    seoDescription:
      "Case study: Sunny Kumar's frontend work on Influency, a React 19 influencer marketplace with 222 RTK Query endpoints, a session layer that survives network failures, deployment recovery and a strict CSP.",
  },
  {
    slug: "education-connect",
    index: "03",
    title: "Education Connect",
    fullTitle: "Education Connect — multi-tenant school LMS",
    category: "Learning Management System",
    sector: "EdTech · Multi-tenant LMS",
    summary:
      "A multi-tenant learning platform for schools: one curriculum, separate portals for admins, mentors and students, and access decided by role, permission and school. I was the sole frontend engineer.",
    highlights: [
      "Four-layer access model from one declarative route table and one guard",
      "Resumable multipart video upload in about 100 dependency-free lines",
      "24 backend-less screens made unreachable instead of shipping mock data",
    ],
    role: "Frontend Engineer · sole frontend developer",
    team: "Sole frontend engineer",
    stack: [
      "React 19",
      "Vite 8",
      "React Router 7",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS v4",
      "React Hook Form",
      "Yup",
      "Docker + nginx",
    ],
    visual: "lms",
    intro:
      "Education Connect gives school administrators, teachers (mentors) and students separate portals into one curriculum: school, class, subject, chapter, content. Access depends on role, fine-grained permission and school, and a super admin works across every school from one header picker. I built the whole frontend over about four months, against a backend another team was specifying at the same time.",
    stats: [
      { value: "41", label: "Live routes, of 66 declared" },
      { value: "5", label: "Roles, 3 active" },
      { value: "64", label: "API endpoints integrated" },
      { value: "~139 KB", label: "Initial JS, gzipped" },
    ],
    statsNote:
      "Measured in the repository: the linter and production build were run, and gzip sizes are of the built chunks. No load times or Lighthouse scores, because none were measured.",
    context:
      "Teaching material lived in shared drives, messaging apps and email, with nothing linking a video to a chapter and no record of who could see what. A provider running several schools also had no safe way to manage them from one place without data crossing between them. Nobody signs up alone: an administrator provisions each account, the system emails a temporary password, and it must be changed before first use.",
    problem:
      "Building against an unfinished backend shaped everything. The API returned 401 for a dead session, a missing permission and a wrong OTP alike. Every write had to carry the right school without each screen remembering to add it. Teaching videos up to 200 MB had to survive unreliable connections. And about a third of the screens had been built on local mock data for endpoints that never arrived.",
    callout: {
      label: "The decision I'd defend",
      title: "Gate it rather than fake it",
      body: "About 13,000 lines (the school portal, mentor analytics, notifications, audit logs and bulk import) were built on local mock stores for endpoints that never arrived. Shipping them would have shown users invented students and saves that vanish on another device. I made those 24 routes unreachable in three ways: a central availability list checked on every navigation, route entries bound straight to an \"unavailable\" screen so the pages are never imported, and a sidebar that hides any gated link. Exactly 24 page modules are never imported, matching exactly 24 gated routes.",
    },
    responsibilities: [
      "Designed the application architecture: a 66-entry declarative route table, a pages, containers and components split, and a single HTTP chokepoint.",
      "Built the four-layer access model (role, super admin, permission, feature availability) across routes, navigation and individual buttons.",
      "Built authentication: login, a three-step OTP recovery that survives a refresh, a change-password screen that works with or without a session, and the session lifecycle.",
      "Built every live admin, mentor and student module on one RTK Query layer of 71 endpoint definitions and 31 cache tags.",
      "Built the three-step upload wizard, resumable multipart video upload and a custom video player with view tracking.",
      "Built a 27-component UI library on Tailwind v4 design tokens, plus the 13-section marketing site.",
    ],
    credits:
      "The container's runtime environment injection (a Go entrypoint and the three-stage Dockerfile) was written by a DevOps teammate. Everything else on this page is my work, according to the git history.",
    architecture: [
      {
        title: "Route table as data",
        detail:
          "66 plain objects consumed by one guard component, so every access decision lives in one readable file and every live route is lazy-loaded.",
      },
      {
        title: "One HTTP chokepoint",
        detail:
          "A single base query owns the auth header, a 30 s timeout, school-scope injection, turning 200-with-failure responses into errors, and session expiry, once for every endpoint.",
      },
      {
        title: "Four access layers",
        detail:
          "Role, super-admin flag, permission name and feature availability. The same data filters the sidebar and removes buttons the user can't use. All of it is UX; the backend authorizes every request.",
      },
      {
        title: "Cascading cache invalidation",
        detail:
          "Mutations invalidate their row, their list and the parent list, so creating a subject updates its class's count and every \"select class\" dropdown refreshes.",
      },
      {
        title: "Per-tab school scope",
        detail:
          "A super admin's chosen school lives in session storage, so two tabs can work in two schools. Changing it resets the cache and remounts the page.",
      },
      {
        title: "Defensive boundaries",
        detail:
          "An unexpected list shape degrades to an empty list instead of crashing the page, unknown roles are refused at login, and unsafe content URLs are rejected.",
      },
    ],
    workflows: [
      {
        title: "Build the curriculum",
        detail: "Admins create classes, subjects and chapters, allocate mentors and enrol students, all scoped to one school.",
      },
      {
        title: "Provision accounts",
        detail: "Email OTP verification before an account exists. Staff are created pending approval and emailed a temporary password.",
      },
      {
        title: "Upload content",
        detail: "Mentors pick class, subject and chapter, add files, then details. Videos upload in resumable parts.",
      },
      {
        title: "Learn",
        detail: "Students see their enrolled subjects and watch content through short-lived signed URLs, with a 15-second progress heartbeat.",
      },
    ],
    challenges: [
      {
        title: "One status code, three meanings",
        problem:
          "The backend returned 401 for a dead session, a missing permission and an invalid OTP. Logging out on 401 would throw out an admin who opened a page they lacked one permission for, or a user who mistyped a recovery code.",
        approach:
          "440 always means expiry. A 401 ends the session only if its message matches neither a permission pattern nor an OTP complaint, matched as subject and complaint separately because the backend words them either way round. A one-shot latch stops five failing requests from producing five logouts.",
        tradeoff:
          "It depends on another team's wording, so the failure direction is chosen on purpose: an unrecognised message counts as expiry. The worst case is an unnecessary logout, never a session that looks alive but isn't.",
        outcome: "Permission errors and wrong OTPs no longer log users out.",
      },
      {
        title: "Resumable multipart upload without an SDK",
        problem:
          "Videos up to 200 MB over unreliable connections. One POST through the API would hit body limits, show no progress and fail completely on a dropped connection.",
        approach:
          "S3-style multipart upload in 102 dependency-free lines: check which parts are already stored so a retry resumes, sign 100 parts at a time because signatures are short-lived, upload four at a time to bound memory and sockets, verify every part's ETag before completing, abort on the server in a finally block, and hold progress at 95% until the server confirms. The session token is never sent to the storage origin.",
        tradeoff:
          "There is no per-part retry, so a failed part fails the batch and relies on resume.",
        outcome: "Interrupted uploads resume instead of starting over, and a failure never leaves orphaned parts behind.",
      },
      {
        title: "Multi-tenancy the client can't be trusted with",
        problem: "Every write must carry the right school, no screen may forget it, and the rule has to be auditable.",
        approach:
          "The scope is injected in the base query rather than in 30 containers. JSON and FormData bodies are rebuilt, never mutated, because RTK Query may retry with the same body. Any caller-supplied scope is stripped before the authoritative value goes in, and a create with no school selected is rejected before the network, with the same message the on-screen notice shows.",
        tradeoff:
          "Tenancy is still asserted by the client, so it is only as safe as the backend's validation. I flagged that as the first thing to verify on the server.",
        outcome: "One place decides which requests carry a school.",
      },
      {
        title: "A password screen with and without a session",
        problem:
          "The backend refuses login on a system-generated password, so a new user must change it before any session exists, while signed-in users need the same screen.",
        approach:
          "The route is deliberately unprotected. Whether a session exists decides the layout, the identity fields and the validation schema, and login hands the user's identity forward so they aren't stranded on an error.",
        tradeoff: "One 490-line component with two modes, instead of two components that would duplicate the password rules.",
        outcome: "First sign-in works, and the checklist, strength meter and validation come from one policy that can't drift.",
      },
    ],
    decisions: [
      {
        decision: "Fail closed, on purpose",
        why: "An unknown role is refused at login and gets an empty navigation. A missing permission removes the control rather than disabling it.",
      },
      {
        decision: "Except for an unreadable token",
        why: "A non-JWT token has no readable expiry. Treating \"unknown\" as \"expired\" would log out valid sessions, so it fails open.",
      },
      {
        decision: "Centralise the API boundary",
        why: "All 64 endpoints are defined in one RTK Query layer, so request bodies and composite keys are written once instead of per screen.",
      },
      {
        decision: "Explain the block instead of just disabling",
        why: "A disabled Add button comes with the reason and an inline school picker, because a disabled button swallows its own tooltip.",
      },
    ],
    implementation: [
      "Route prefetching on sidebar hover and on keyboard focus.",
      "81 code-split chunks, with three stable vendor chunks cached for a year.",
      "30-minute idle logout, logout at token expiry and cross-tab logout sync.",
      "Account recovery resumes at the code step after a refresh, never at the password step.",
      "CSV exports protected against spreadsheet formula injection.",
      "Content URLs limited to safe schemes; an expired playback URL is refetched once.",
      "Production CSP of script-src 'self', with no inline script or eval.",
      "Fonts self-hosted, with the display face loaded only on the marketing page.",
    ],
    results: [
      "Lint is clean and the production build succeeds.",
      "Initial payload measured at about 139 KB of gzipped JavaScript, across 81 chunks.",
      "64 backend endpoints integrated through one RTK Query layer.",
      "No backend-less screen can be reached: 24 gated routes, 24 page modules never imported.",
    ],
    reflection: [
      "Add automated tests, starting with the multipart uploader and the video player, the most intricate parts.",
      "Keep unshipped work on a branch. Gating was right; leaving 13,000 unreachable lines in main was the easier choice, not the better one.",
      "Ask the backend for machine-readable error codes. Matching another team's wording works, but it is fragile by design.",
    ],
    learnings: [
      "Where a cross-cutting concern lives matters more than how it is written.",
      "Choosing the failure direction is a design decision, and the right answer changes with context.",
      "Integrating against an unfinished backend is mostly a question of product honesty.",
      "A disabled button is a dead end. Pair every block with a reason and a way forward.",
    ],
    confidentiality:
      "Illustrative schematic. Real schools, course content and users are confidential and are not shown.",
    seoDescription:
      "Case study: Sunny Kumar's frontend work as sole engineer on Education Connect, a multi-tenant React 19 LMS with a four-layer access model, resumable multipart video upload and a gated, mock-free release.",
  },
  {
    slug: "order-management-system",
    index: "04",
    title: "Order Management System",
    fullTitle: "Order Management System — pharma reorder planning",
    category: "Inventory & Reorder Platform",
    sector: "B2B · Pharmaceutical distribution",
    summary:
      "An internal tool for a pharmaceutical distributor: staff upload stock, purchase and sales exports from their ERP, and the app turns them into company-wise purchase orders, sorted by how much the demand data can be trusted and ready to download. I was the sole frontend engineer.",
    highlights: [
      "Purchase orders sorted into Healthy, Review and Critical, with quantities kept to pack multiples",
      "Two-step CSV import with background processing, status checks and in-browser preview",
      "Excel or ZIP export from one button, named from the server's headers",
    ],
    role: "Frontend Engineer · sole frontend developer",
    team: "Sole frontend engineer",
    stack: [
      "React 19",
      "Vite 6",
      "React Router 7",
      "Redux Toolkit",
      "RTK Query",
      "Material UI 6",
      "React Hook Form",
      "Yup",
      "Docker + nginx",
    ],
    visual: "reorder",
    intro:
      "The Order Management System is a back-office tool for a pharmaceutical distributor that stocks thousands of medicines from many manufacturers. Staff upload closing stock, purchase history and sales history exported from their ERP, then generate purchase orders for a 7, 15 or 30-day horizon. I built the entire frontend, its documentation and its QA plan in about two months.",
    stats: [
      { value: "34", label: "Commits of 38 across all branches" },
      { value: "11", label: "Lazy-loaded routes" },
      { value: "25", label: "API endpoints integrated" },
      { value: "15", label: "Shared UI components" },
      { value: "123", label: "Manual QA cases written" },
      { value: "50 MB", label: "CSV size checked before upload" },
    ],
    statsNote:
      "Counted in the repository: commits across all branches, route entries, RTK Query endpoint definitions and shared components. The QA cases are a written manual plan, of which 5 have been executed, and there are no automated tests yet. No load times or Lighthouse scores, because none were measured.",
    context:
      "Replenishment was worked out in spreadsheets: closing stock on one side, months of purchases and sales on the other, and a manufacturer's purchase multiple to respect for every SKU. A mistake means a stockout, or money tied up in stock that doesn't move.",
    problem:
      "The ERP only exports CSV files, some large enough that the backend processes them in the background while the gateway times out. Purchase orders had to come back grouped by how much the demand history can be trusted, editable without breaking pack multiples, and downloadable as one Excel file or a ZIP of several. And one build had to run in every environment.",
    callout: {
      label: "The decision I'd defend",
      title: "\"Still processing\" is not an error",
      body: "A 50 MB stock file is processed in the background, and while it is, the gateway can answer 502, 503 or 504. Shown as failures, those make staff upload the same file again and duplicate a large import. So import is two steps, upload and then trigger processing, each with its own error: if the upload worked and the trigger didn't, the user is told the file is safe and can check its status. A status dialog shows imported and total rows, timestamps and any error, with a refresh button, and a gateway timeout reads as \"still processing in the background\".",
    },
    responsibilities: [
      "Designed the architecture: thin pages, smart containers, feature components and a 15-component shared UI kit.",
      "Put all 25 endpoints behind one RTK Query slice with 7 cache tags, the auth header and session-expiry logout.",
      "Built purchase-order generation, the Healthy, Review and Critical sections, quantity steppers and Excel or ZIP export.",
      "Built four CSV import modules with upload, background processing, status checks, history and file preview.",
      "Built the products catalogue with server-side pagination, search, add, price edit and delete.",
      "Added the error boundary, safe storage and error helpers, and cleared every SonarQube finding.",
      "Wrote the README, the architecture document and a 123-case manual QA plan.",
    ],
    credits:
      "The container's runtime-configuration entrypoint is reused unchanged from a DevOps teammate's work on another project. I wired it into this image. The repository bootstrap and shared CI templates came from the platform team, and the backend and ERP exports belong to other teams.",
    architecture: [
      {
        title: "Five layers",
        detail: "Routes, containers that own data and forms, feature components, a shared UI kit, and pure utilities for scoring, CSV and errors.",
      },
      {
        title: "One API slice",
        detail: "Every endpoint is injected into one RTK Query slice, so auth, expiry and cache invalidation are decided once.",
      },
      {
        title: "Pure reducers",
        detail: "Saving the session to local storage happens in middleware, so reducers stay free of side effects.",
      },
      {
        title: "Dual-mode table",
        detail: "One data table sorts and pages in memory for small sets, and hands control to the server for large ones.",
      },
      {
        title: "Runtime configuration",
        detail: "Values written when the container starts take priority over build-time ones, so one image runs in every environment.",
      },
      {
        title: "Split bundles",
        detail: "Every route is lazy, with React, MUI and Redux in separate vendor chunks the browser can cache.",
      },
    ],
    workflows: [
      { title: "Import", detail: "Upload closing stock, purchase or sales CSVs. The server processes them in the background." },
      { title: "Monitor", detail: "Check each batch's status, imported counts and errors, and preview the uploaded file." },
      { title: "Generate", detail: "Choose companies, a 7, 15 or 30-day horizon and a stock date, then build purchase orders." },
      { title: "Review & export", detail: "Adjust quantities in valid multiples, then download Excel for one company or a ZIP for several." },
    ],
    challenges: [
      {
        title: "Quantities that respect pack multiples",
        problem: "Manufacturers sell in fixed multiples, so an order of 12 when the multiple is 10 can't be placed.",
        approach:
          "A pure scoring module rounds to the nearest multiple, rounding up on a tie, scores how much of a multiple the demand covers, and sends anything with under three months of history to Review whatever its score. The quantity cell snaps a typed value to a valid multiple and says that it did.",
        stakes: "Every line that can't be ordered as written is a phone call to fix it.",
        tradeoff:
          "Edits on the overview stay in memory until export. Only the item detail page saves them to the server, which is the next thing I would unify.",
        outcome: "Quantities stay on valid multiples, and thin demand history is never mistaken for a healthy signal.",
      },
      {
        title: "Excel or ZIP from one button",
        problem: "One company exports an .xlsx and several export a .zip, so a hardcoded extension broke downloads.",
        approach:
          "A custom response handler reads Content-Disposition, including the RFC 5987 UTF-8 form, falls back to the content type for the extension, and relabels the button to match.",
        outcome: "Filenames and extensions come out right for single and multi-company orders.",
      },
      {
        title: "Previewing CSVs without a spreadsheet library",
        problem: "People wanted to see what they had uploaded, but SheetJS was a heavy dependency for a 20-row preview.",
        approach:
          "A dependency-free RFC 4180 parser that handles quoted commas, escaped quotes and CRLF line endings, stops after 21 records, and runs behind an AbortController so closing the dialog cancels the fetch.",
        tradeoff: "Binary .xlsx files can't be previewed, so the dialog offers a download instead.",
        outcome: "SheetJS left the bundle, and previews load only what they show.",
      },
    ],
    decisions: [
      {
        decision: "Treat a 400 that says \"jwt expired\" as expiry",
        why: "The backend doesn't always use 401, so one check in the API slice covers both.",
      },
      {
        decision: "Keep side effects out of reducers",
        why: "Session persistence lives in middleware, so state changes stay predictable and easy to test.",
      },
      {
        decision: "Check files before they leave the browser",
        why: "Extension, MIME type and size are checked on drop, so a wrong file fails in a second, not after a 50 MB upload.",
      },
    ],
    implementation: [
      "Route-level code splitting with three vendor chunks.",
      "Fresh data whenever a list or history tab is opened.",
      "Redux's serializability check kept on, with a narrow whitelist for File objects.",
      "Accordion actions placed beside the summary rather than inside it, so buttons never nest.",
      "Indian currency formatting with lakh and crore compaction.",
      "A top-level error boundary, so a render crash never leaves a blank screen.",
    ],
    results: [
      "11 routes and 25 endpoints, passing ESLint, Prettier and a blocking SonarQube gate.",
      "One container image for every environment, including a read-only root filesystem.",
      "Architecture docs and a 123-case manual QA plan shipped with the code.",
    ],
    reflection: [
      "Test the pure modules first. Scoring, CSV parsing and file validation are the easiest code to cover, and none of it is tested.",
      "Type the API boundary. Fallbacks between snake_case and camelCase everywhere mean the contract was never pinned down.",
      "Debounce search. On the products table every keystroke is a request.",
      "Extract one import flow. Four upload containers repeat the same state machine.",
    ],
    learnings: [
      "For long-running work, a clear \"still processing\" beats a fast error.",
      "Centralising auth and error handling in one API slice pays off with every endpoint you add.",
      "Decide early how configuration reaches a container. It's painful to retrofit.",
    ],
    confidentiality:
      "Illustrative schematic. The client, its products, prices and orders are confidential and are not shown.",
    seoDescription:
      "Case study: Sunny Kumar's work as sole frontend engineer on a pharmaceutical Order Management System, with React 19 and RTK Query, pack-multiple purchase orders and resilient background CSV imports.",
  },
  {
    slug: "abhiyan-basera",
    index: "05",
    title: "Abhiyan Basera",
    fullTitle: "Abhiyan Basera Public Portal",
    category: "Citizen Application Portal",
    sector: "GovTech · Rural housing",
    summary:
      "Bihar's portal for landless rural families to apply for homestead land, or up to ₹1,00,000 to buy it: OTP sign-in through Bihar Bhumi, a Hindi-first application, document uploads and a printable acknowledgement. I was the primary frontend maintainer.",
    highlights: [
      "Sign-in that resumes each applicant at their saved stage",
      "Three four-level revenue address cascades: district, circle, halka, village",
      "One component for the pre-submit preview and the printable A4 receipt",
    ],
    role: "Frontend Engineer · primary frontend maintainer",
    team: "Largest contributor in a small team",
    stack: ["React 19", "Vite 8", "React Router 7", "Tailwind CSS v4", "Formik", "Yup", "Axios", "Docker + nginx"],
    visual: "public-portal",
    intro:
      "Abhiyan Basera and the Mukhyamantri Grihasthal Sahayata Yojana help landless rural families in Bihar (Scheduled Caste, Scheduled Tribe and backward-class households) get land for a home: government land where it is available, or up to ₹1,00,000 to buy at least three decimals. This is the citizen portal for the Department of Revenue and Land Reforms. I built most of its screens and maintained it through production.",
    stats: [
      { value: "41", label: "Commits across branches, the most of anyone" },
      { value: "6", label: "Routes, all lazy-loaded" },
      { value: "7", label: "API endpoints integrated" },
      { value: "5", label: "Required document uploads" },
      { value: "3", label: "Revenue addresses per application" },
      { value: "4", label: "Levels in each address cascade" },
    ],
    statsNote:
      "Counted in the repository and its git history: commits across all branches under any of my author names, route definitions, endpoints the app actually calls and fields in the application form. There are no automated tests, and no traffic or speed figures, because none were measured.",
    context:
      "Applications used to go on paper to the Circle Officer. Applicants must already be registered on Bihar Bhumi, the state land portal, many of them apply from a phone, and the whole interface is in Hindi.",
    problem:
      "Applicants leave and come back at any of three stages: just signed in, profile registered, or application submitted. Each return has to land on the right step, and a submitted application must never reopen. Every application records three locations (current home, father's ancestral home and birthplace), each down to the revenue village, plus five scanned documents and two legal declarations, and it ends with a receipt the applicant can print.",
    callout: {
      label: "The decision I'd defend",
      title: "One layout, two jobs",
      body: "The pre-submission preview and the post-submission receipt show the same information, so I built one component that does both. In preview mode it reads the live form values, mapped to district and village names, with Back and Submit buttons. In receipt mode it reads the saved application from the server and adds the application number, ten official instructions and a government header that only appears in print. A4 print rules hide the site's navigation. The applicant reviews exactly what the receipt will say.",
    },
    responsibilities: [
      "Built the Bihar Bhumi mobile check and OTP sign-in, and the redirects that resume each applicant at their stage.",
      "Built the public home page: scheme summary, leadership, eligible groups and the process.",
      "Rebuilt most of the application form: family members, the three address cascades, residence duration and document uploads.",
      "Built the shared preview and the printable acknowledgement receipt.",
      "Added the token-expiry interceptor, central route config, lazy routes, hash scrolling and the 404 page.",
      "Built the responsive navigation drawer and kept the leadership content current.",
      "Fixed SonarQube findings and upgraded to React 19, Vite 8, Tailwind CSS v4 and Node 24.",
    ],
    credits:
      "A teammate scaffolded the project and wrote the first versions of the form, API client and receipt page, which I later reworked. DevOps colleagues set up the Docker images, deployments and SonarQube workflows. The backend, OTP service and officer portal belong to other teams.",
    architecture: [
      {
        title: "Lazy route table",
        detail: "Six routes, with every page and guard lazy-loaded under one Suspense boundary inside a shared layout.",
      },
      {
        title: "Progress-driven routing",
        detail: "Two saved flags decide where a signed-in user goes: registration, the application or the receipt.",
      },
      {
        title: "Context, not Redux",
        detail: "Only the session is global. Everything else is form state, which Formik already owns.",
      },
      {
        title: "Reusable form kit",
        detail: "Text, select, file, date-range and read-only inputs bound to Formik, with the same styling and inline errors.",
      },
      {
        title: "One API wrapper",
        detail: "A shared Axios instance with an expiry interceptor, and one helper for JSON and multipart requests.",
      },
    ],
    workflows: [
      { title: "Sign in", detail: "Enter a Bihar Bhumi mobile number, receive an OTP and verify. Unregistered numbers get a link to Bihar Bhumi." },
      { title: "Register", detail: "First-time applicants give their name, guardian's name, Aadhaar number and category, confirmed by a second OTP." },
      { title: "Apply", detail: "Family members, three revenue addresses, residence duration, five documents and two declarations." },
      { title: "Preview, submit, print", detail: "Review everything, submit once, then print the acknowledgement with its application number." },
    ],
    challenges: [
      {
        title: "Resuming at the right step",
        problem: "Applicants leave and return at any stage, and a submitted application has to stay locked.",
        approach:
          "Routing reads the session's saved flags: submitted goes to the receipt, registered goes to the form, anyone else to registration. The sign-in page, header, hero button and form all follow the same rule, and the form sends a submitted applicant to the receipt.",
        stakes: "A citizen who lands on the wrong step, or reopens a submitted form, ends up with a duplicate or broken application.",
        tradeoff: "The rule lives in four places. One shared helper would stop them drifting apart.",
        outcome: "A returning applicant lands on their next step.",
      },
      {
        title: "Three address cascades on one form",
        problem:
          "Each address is district, circle, halka and village, three times over, and every level is loaded from the server using the levels above it.",
        approach:
          "Separate option lists and change handlers for each address. Changing a level clears everything beneath it before the next level loads.",
        tradeoff:
          "That is three parallel copies of the same logic, and the duplication has already let a field-name typo through. One reusable address-group component is the fix.",
        outcome: "Each address keeps its own selections, down to the revenue village.",
      },
      {
        title: "Uploads finished before submit",
        problem: "Five scanned documents over mobile connections. Uploading them all at the end makes the final submit slow and fragile.",
        approach:
          "Each file uploads the moment it is chosen, after a type check: PDF for certificates, JPEG or PNG for the family photo. The returned path fills the form field, which satisfies validation, and a View link opens the stored file.",
        tradeoff: "There is no client-side size limit yet.",
        outcome: "Final submission only sends data; the files are already stored.",
      },
    ],
    decisions: [
      {
        decision: "Context and Formik, no Redux",
        why: "The only global state is the session, so a store would add ceremony without solving anything.",
      },
      {
        decision: "Upload on select",
        why: "A failure shows up next to its field while the applicant still has the file to hand.",
      },
      {
        decision: "Strip empty family rows before submit",
        why: "Optional blank rows never reach the record.",
      },
    ],
    implementation: [
      "Family rows that sanitise input: letters only for names, digits only for Aadhaar and age.",
      "A new family row requires the previous one to be complete, with a 12-digit Aadhaar number.",
      "Residence duration counted inclusively from a date range capped at today.",
      "Declarations that unlock only once the form is valid.",
      "An A4 print stylesheet with a print-only government header.",
      "A mobile drawer that closes on an outside click.",
    ],
    results: [
      "Deployed to production and staging through automated Docker pipelines, with a SonarQube gate on pull requests.",
      "Applicants get an application number and a printable acknowledgement when they submit.",
      "41 commits across branches, the most of any contributor.",
    ],
    reflection: [
      "Test the sign-in and resume logic first. It decides where every user goes.",
      "Extract the address cascade into one component before adding a fourth address.",
      "Handle network failures explicitly. Silent catch blocks hide them from the people who need to retry.",
      "Track the lockfile, so container builds are reproducible.",
    ],
    learnings: [
      "In a multi-stage citizen journey, the server's progress flags are the source of truth.",
      "Show people exactly what they are submitting. Reusing the receipt layout made that cheap.",
      "Hindi-first means validation errors and notices too, not just labels.",
    ],
    confidentiality:
      "Illustrative schematic. Applicant names, Aadhaar numbers, addresses and documents are confidential and are not shown.",
    seoDescription:
      "Case study: Sunny Kumar's frontend work on the Abhiyan Basera citizen portal for Bihar's Revenue and Land Reforms department: OTP sign-in through Bihar Bhumi, cascading revenue addresses and a printable acknowledgement.",
  },
  {
    slug: "land-conversion-portal",
    index: "06",
    title: "Land Conversion Portal",
    fullTitle: "Land Conversion Portal — Government of Bihar",
    category: "Citizen Application & Payments",
    sector: "GovTech · Land revenue",
    summary:
      "Bihar's citizen portal for converting agricultural land to non-agricultural use: Bihar Bhumi verification, OTP sign-in, a five-step application built on official land records, fee payment with reverification, and a downloadable certificate. I was the primary frontend engineer.",
    highlights: [
      "Five-step application on official Jamabandi records, with drafts that resume where they stopped",
      "Hindi multi-unit land areas parsed without regex, to clear a ReDoS security gate",
      "Token refresh behind a single lock, so concurrent expiries trigger one refresh",
    ],
    role: "Frontend Engineer · primary frontend contributor",
    team: "Primary contributor among four engineers",
    stack: ["React 19", "React Compiler", "Rolldown-Vite", "React Router 7", "Redux Toolkit", "RTK Query", "SCSS Modules", "Docker + nginx"],
    visual: "workflow",
    intro:
      "In Bihar, converting agricultural land to residential, commercial or other use is governed by the Bihar Agricultural Land (Conversion for Non-Agriculture Purposes) Act, 2010. This portal, for the Department of Revenue and Land Reforms, lets a landowner do it online: verify their identity through Bihar Bhumi, pull their land record by Jamabandi number, choose plots and boundaries, submit under OTP, pay the conversion fee and download the certificate. I integrated the APIs and built most of the citizen flow.",
    stats: [
      { value: "18", label: "Commits of 37, the most of anyone" },
      { value: "20", label: "API endpoints integrated" },
      { value: "5", label: "Application steps" },
      { value: "15", label: "Routes, 8 live" },
      { value: "3", label: "Land units normalised" },
      { value: "4", label: "Mandatory Hindi declarations" },
    ],
    statsNote:
      "Counted in the repository and its git history: commits across all branches, endpoints the app calls, and route definitions (seven of the fifteen are placeholder pages). There are no automated tests, and no traffic or speed figures, because none were measured.",
    context:
      "Land conversion used to mean offline filings, manual checks against the land register and fee calculations by hand. The land record itself comes from Bihar Bhumi as deeply nested data with inconsistent field names, and plot areas arrive as Hindi strings mixing acres, decimals and hectares.",
    problem:
      "A citizen may hold land across several Jamabandi records, select only some plots, and convert only part of each, which can't exceed what the record says they own. Long applications are rarely finished in one sitting. Fees are paid on an external gateway whose result may need checking again, and the certificate is only available once payment clears. All of it had to pass a SonarQube gate that flags regular expressions prone to catastrophic backtracking.",
    callout: {
      label: "The decision I'd defend",
      title: "Parse land areas without a regex",
      body: "Bihar Bhumi gives a plot's area as a string like \"0 एकड़ | 12.66 डिसमील | 0 हेक्टर\". The regex that parsed it tripped SonarQube's ReDoS rule, a real risk on unbounded Unicode input. I replaced it with a bounded parser: cap the string at 200 characters, split on the pipe, read each number, and convert everything to decimals (acres × 100, plus decimals, plus hectares × 247.105). The user's entry is capped at 20 characters before one anchored check, then must be above zero and no more than the plots' total. It is linear, readable, and passed the gate.",
    },
    responsibilities: [
      "Integrated the APIs for login, registration and Bihar Bhumi verification, and refined the onboarding flow.",
      "Integrated all five application steps and the citizen dashboard.",
      "Built draft continuation, land-detail editing and the application preview.",
      "Built plot selection and area validation, and fixed the ReDoS and SonarQube findings in it.",
      "Built the submission success and failure modals.",
      "Integrated payment details and payment initiation, and built payment history, reverification and certificate download.",
      "Added the refresh-token lock, placeholder pages, Indian date formatting and the Node 24 upgrade.",
    ],
    credits:
      "A teammate built the first UI scaffold, another built the payment modal and the first version of the verification page, and a DevOps teammate wrote the container's Go runtime-configuration entrypoint. The backend, Bihar Bhumi integration and payment gateway belong to other teams. The officer workflow is not built yet; those links show placeholder pages.",
    architecture: [
      {
        title: "Pages, containers, components",
        detail: "Thin route pages, containers that own data, drafts and navigation, and presentational step components.",
      },
      {
        title: "One RTK Query slice",
        detail: "Six endpoint modules injected into one slice, sharing the auth headers and the refresh logic.",
      },
      {
        title: "Refresh behind a lock",
        detail: "The first expired request starts one refresh. Every other request waits on the same promise, then retries with the new token.",
      },
      {
        title: "Drafts in two scopes",
        detail: "A new application and each resumed one persist under separate keys, so two drafts never overwrite each other.",
      },
      {
        title: "Lazy routes, compiled memoisation",
        detail: "Every page is lazy-loaded, and the React Compiler handles memoisation at build time.",
      },
    ],
    workflows: [
      { title: "Verify & sign in", detail: "Check the mobile number against Bihar Bhumi, register with an OTP, then sign in with an OTP." },
      { title: "Apply", detail: "Look up the Jamabandi, pick plots, enter area, purpose and boundaries, add applicant details and documents." },
      { title: "Submit", detail: "Preview, accept four declarations (and an optional fee exemption with proof) and confirm with an OTP." },
      { title: "Pay & download", detail: "Confirm the fee, pay on the gateway, reverify a pending payment, and download the certificate once paid." },
    ],
    challenges: [
      {
        title: "Concurrent token expiry",
        problem:
          "The dashboard fires several requests at once. When the token expires, each one fails, and each would start its own refresh, invalidating a rotating refresh token and logging the user out.",
        approach:
          "A refresh lock in the base query. The first failure on a 401, or on a 400 or 500 that says the token expired, starts the refresh and stores the promise. The rest await that promise and replay their original request with the new token. If refresh fails, the session is cleared.",
        stakes: "A citizen halfway through a long application shouldn't be signed out by a race condition.",
        tradeoff: "A request that still gets a 401 after a successful refresh isn't capped, so a retry limit is the next guard to add.",
        outcome: "One refresh per expiry, however many requests were in flight.",
      },
      {
        title: "Applications finished over several sittings",
        problem: "Five steps of land, plot, boundary and applicant data are rarely completed at once, and a refresh must not wipe them.",
        approach:
          "The wizard persists its data, current step and furthest step reached. Step one locks once the land record is fetched. A draft opened from the dashboard reloads from the server and resumes at applicant details if those are missing, or at land details otherwise. Saving land details creates the application the first time and updates it after that.",
        tradeoff:
          "Draft data, including applicant details, lives in browser storage until submission. Server-side drafts would be the safer design.",
        outcome: "Citizens pick up a pending application from the dashboard at the step they left.",
      },
      {
        title: "Knowing a fee was actually paid",
        problem: "Payment happens on an external gateway, and a transaction can come back pending or failed even when money moved.",
        approach:
          "A fee breakdown (area, MVR rate, percentage, amount) that must be confirmed before redirecting to the gateway. Payment history lists every attempt, any attempt that isn't paid can be reverified in place, and the certificate button appears only once the application is marked paid, downloading a server-generated PDF.",
        outcome: "A stuck payment can be resolved from the dashboard without contacting the office.",
      },
    ],
    decisions: [
      {
        decision: "Server-generated certificates",
        why: "An official certificate shouldn't depend on browser fonts or a CDN script, so download replaced the earlier in-browser PDF rendering.",
      },
      {
        decision: "Confirm the amount before paying",
        why: "An explicit check on the fee breakdown makes the citizen look at the figure before leaving for the gateway.",
      },
      {
        decision: "Lock step one",
        why: "Once a land record is attached, changing it would invalidate every later step, so it can't be revisited.",
      },
    ],
    implementation: [
      "Bihar Bhumi register data flattened from nested children, with aliases for misspelt fields.",
      "Several Jamabandi records attached to one application, with plots selected across them.",
      "Four-direction boundaries recorded for every plot being converted.",
      "An optional fee exemption that requires its own PDF before submission.",
      "60-second OTP resend cooldowns, with fields locked once a code is sent.",
      "Dates in Indian format throughout.",
    ],
    results: [
      "Citizens can apply, resume, pay, reverify and download their certificate from one dashboard.",
      "Land-area validation clears the SonarQube security gate on every merge.",
      "18 of 37 commits, the most of any contributor.",
    ],
    reflection: [
      "Share the parsing code. The area parser and the record flattener each live in two places, and one copy of the flattener is already missing from the resume flow.",
      "Keep drafts on the server, so applicant details never sit in browser storage.",
      "Test the refresh lock and the area parser. Both are small, pure and critical.",
      "Add a 404 route and an error boundary, so an unknown URL never shows a blank screen.",
    ],
    learnings: [
      "Legacy government data needs a defensive boundary layer; the screens shouldn't know how messy it is.",
      "A security gate is a design constraint, not just a hurdle. The bounded parser is simpler than the regex it replaced.",
      "Payments need a way back. Reverification turned an unclear failure into a button.",
    ],
    confidentiality:
      "Illustrative schematic. Land records, owner names, Aadhaar numbers and payments are confidential and are not shown.",
    seoDescription:
      "Case study: Sunny Kumar's frontend work on Bihar's Land Conversion Portal: a five-step application on Bihar Bhumi land records, ReDoS-safe area validation, a token refresh lock and payment reverification.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The full title without a leading repeat of the short title, for use as a subtitle. */
export const subtitleOf = (p: Project) => {
  const prefix = `${p.title} — `;
  if (!p.fullTitle.startsWith(prefix)) return p.fullTitle === p.title ? "" : p.fullTitle;
  const rest = p.fullTitle.slice(prefix.length);
  return rest.charAt(0).toUpperCase() + rest.slice(1);
};
