import type { ReactNode } from "react";
import type { VisualKind } from "@/content/projects";

// Illustrative interface schematics. The production apps are confidential, so these are
// deliberately abstract drawings of each product's key workflow, never screenshots.
// Drawn as SVG so they stay crisp at every size and cost almost nothing to load.

const C = {
  ink: "#171717",
  ink2: "#666666",
  line: "#EAE8E2",
  lineStrong: "#DCD9D0",
  muted: "#F1F0EC",
  surface: "#FFFFFF",
  accent: "#315EFB",
  accentSoft: "#E6ECFF",
  canvas: "#FAF9F6",
};

const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const SANS = "var(--font-inter), ui-sans-serif, system-ui";

const Bar = ({ x, y, w, h = 8, fill = C.muted, r = 4 }: { x: number; y: number; w: number; h?: number; fill?: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
);

const T = ({
  x,
  y,
  children,
  size = 12,
  fill = C.ink,
  weight = 500,
  mono = false,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  mono?: boolean;
  anchor?: "start" | "middle" | "end";
}) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? MONO : SANS} textAnchor={anchor}>
    {children}
  </text>
);

/** Desktop browser chrome. Children are drawn in a coordinate space starting at (x, y + 36). */
const Browser = ({ x, y, w, h, url, children }: { x: number; y: number; w: number; h: number; url: string; children: ReactNode }) => (
  <g>
    <rect x={x} y={y + 6} width={w} height={h} rx={14} fill={C.ink} opacity={0.05} />
    <rect x={x} y={y} width={w} height={h} rx={12} fill={C.surface} stroke={C.lineStrong} />
    <path d={`M${x} ${y + 36}H${x + w}`} stroke={C.line} />
    <circle cx={x + 20} cy={y + 18} r={4.5} fill={C.lineStrong} />
    <circle cx={x + 35} cy={y + 18} r={4.5} fill={C.lineStrong} />
    <circle cx={x + 50} cy={y + 18} r={4.5} fill={C.lineStrong} />
    <rect x={x + w / 2 - 120} y={y + 9} width={240} height={18} rx={9} fill={C.muted} />
    <T x={x + w / 2} y={y + 22} size={10} fill={C.ink2} mono anchor="middle">
      {url}
    </T>
    {children}
  </g>
);

const Phone = ({ x, y, w = 200, h = 400, children }: { x: number; y: number; w?: number; h?: number; children: ReactNode }) => (
  <g>
    <rect x={x} y={y + 8} width={w} height={h} rx={30} fill={C.ink} opacity={0.07} />
    <rect x={x} y={y} width={w} height={h} rx={28} fill={C.surface} stroke={C.lineStrong} />
    <rect x={x + w / 2 - 28} y={y + 12} width={56} height={14} rx={7} fill={C.ink} />
    {children}
  </g>
);

const Badge = ({ x, y, label, tone }: { x: number; y: number; label: string; tone: "accent" | "neutral" | "ink" }) => {
  const w = label.length * 6.4 + 20;
  const fill = tone === "accent" ? C.accentSoft : tone === "ink" ? C.ink : C.muted;
  const color = tone === "accent" ? C.accent : tone === "ink" ? C.surface : C.ink2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={20} rx={10} fill={fill} />
      <T x={x + w / 2} y={y + 13.5} size={10} fill={color} mono anchor="middle">
        {label}
      </T>
    </g>
  );
};

/* ---------------- Individual schematics ---------------- */

function Registration() {
  const steps = ["Student category", "Student details", "Address", "Nationality", "Special ability", "Documents", "Preview & pay"];
  return (
    <>
      <Browser x={40} y={44} w={880} h={600} url="school / madhyama-registration">
        {/* stepper */}
        <rect x={40} y={80} width={230} height={564} fill={C.canvas} />
        <path d="M270 80V644" stroke={C.line} />
        <T x={68} y={122} size={11} fill={C.ink2} mono>
          APPLICATION
        </T>
        {steps.map((s, i) => {
          const cy = 156 + i * 58;
          const done = i < 5;
          const current = i === 5;
          return (
            <g key={s}>
              {i < steps.length - 1 ? <path d={`M80 ${cy + 13}V${cy + 45}`} stroke={done ? C.accent : C.lineStrong} strokeWidth={1.5} /> : null}
              <circle cx={80} cy={cy} r={12} fill={done ? C.accent : current ? C.surface : C.surface} stroke={done || current ? C.accent : C.lineStrong} strokeWidth={1.5} />
              {done ? <path d={`M74.5 ${cy}l3.8 3.8 7-7.4`} stroke={C.surface} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
              {current ? <circle cx={80} cy={cy} r={4} fill={C.accent} /> : null}
              <T x={104} y={cy + 4} size={13} fill={current ? C.ink : C.ink2} weight={current ? 600 : 500}>
                {s}
              </T>
            </g>
          );
        })}
        {/* main */}
        <T x={310} y={128} size={11} fill={C.ink2} mono>
          STEP 06 OF 07
        </T>
        <T x={310} y={158} size={22} weight={600}>
          Photo, signature and documents
        </T>
        <Bar x={310} y={174} w={360} h={8} />
        {/* dropzone */}
        <rect x={310} y={206} width={520} height={120} rx={10} fill={C.canvas} stroke={C.lineStrong} strokeDasharray="5 5" />
        <path d="M570 246v24M560 256l10-10 10 10" stroke={C.ink2} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <T x={570} y={296} size={12} fill={C.ink2} anchor="middle">
          JPG or PNG for photo and signature · PDF for documents
        </T>
        {/* files */}
        {[
          { name: "student-photo.jpg", state: "Uploaded", tone: "accent" as const },
          { name: "student-signature.png", state: "Uploaded", tone: "accent" as const },
          { name: "supporting-document.pdf", state: "If private", tone: "neutral" as const },
        ].map((f, i) => (
          <g key={f.name}>
            <rect x={310} y={346 + i * 62} width={520} height={50} rx={8} fill={C.surface} stroke={C.line} />
            <rect x={324} y={358 + i * 62} width={26} height={26} rx={6} fill={C.muted} />
            <T x={364} y={376 + i * 62} size={13}>
              {f.name}
            </T>
            <Badge x={735} y={361 + i * 62} label={f.state} tone={f.tone} />
          </g>
        ))}
        {registrationFooter()}
      </Browser>

      {/* phone: payment status */}
      <Phone x={850} y={180} w={210} h={430}>
        <T x={872} y={232} size={10} fill={C.ink2} mono>
          PAYMENT STATUS
        </T>
        <rect x={872} y={248} width={166} height={150} rx={12} fill={C.canvas} stroke={C.line} />
        <circle cx={955} cy={292} r={22} fill={C.accentSoft} />
        <path d="M945 292l7 7 13-14" stroke={C.accent} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <T x={955} y={340} size={14} weight={600} anchor="middle">
          Payment successful
        </T>
        <T x={955} y={360} size={10} fill={C.ink2} anchor="middle" mono>
          Checked by transaction ID
        </T>
        <Bar x={892} y={376} w={126} h={6} />
        {["Registration", "Fee", "Transaction"].map((l, i) => (
          <g key={l}>
            <T x={872} y={432 + i * 34} size={12} fill={C.ink2}>
              {l}
            </T>
            <circle cx={1030} cy={428 + i * 34} r={5} fill={C.accent} />
            <path d={`M872 ${444 + i * 34}H1038`} stroke={C.line} />
          </g>
        ))}
        <rect x={872} y={548} width={166} height={38} rx={19} fill={C.ink} />
        <T x={955} y={571} size={12} fill={C.surface} anchor="middle" weight={600}>
          Print registration
        </T>
      </Phone>
    </>
  );
}

function registrationFooter() {
  return (
    <g>
      <path d="M270 590H920" stroke={C.line} />
      <rect x={310} y={604} width={96} height={28} rx={14} fill={C.surface} stroke={C.lineStrong} />
      <T x={358} y={622} size={12} anchor="middle">
        Back
      </T>
      <rect x={710} y={604} width={120} height={28} rx={14} fill={C.ink} />
      <T x={770} y={622} size={12} fill={C.surface} anchor="middle" weight={600}>
        Continue
      </T>
    </g>
  );
}

function Dashboard() {
  const roles = ["Brand", "Influencer", "Admin"];
  return (
    <>
      <Browser x={40} y={44} w={1020} h={620} url="app / brand / dashboard">
        <rect x={40} y={80} width={200} height={584} fill={C.canvas} />
        <path d="M240 80V664" stroke={C.line} />
        {/* role switch */}
        <rect x={58} y={100} width={164} height={32} rx={8} fill={C.muted} />
        {roles.map((r, i) => (
          <g key={r}>
            {i === 0 ? <rect x={61 + i * 53} y={103} width={52} height={26} rx={6} fill={C.surface} stroke={C.line} /> : null}
            <T x={87 + i * 53} y={120} size={10} fill={i === 0 ? C.ink : C.ink2} anchor="middle" weight={i === 0 ? 600 : 500}>
              {r}
            </T>
          </g>
        ))}
        {["Overview", "Campaigns", "Creators", "Messages", "Payments"].map((n, i) => (
          <g key={n}>
            {i === 0 ? <rect x={58} y={152 + i * 38} width={164} height={30} rx={7} fill={C.surface} stroke={C.line} /> : null}
            <rect x={70} y={162 + i * 38} width={10} height={10} rx={3} fill={i === 0 ? C.accent : C.lineStrong} />
            <T x={92} y={171 + i * 38} size={12} fill={i === 0 ? C.ink : C.ink2}>
              {n}
            </T>
          </g>
        ))}
        {/* header */}
        <T x={270} y={124} size={20} weight={600}>
          Campaign overview
        </T>
        <Bar x={270} y={136} w={220} h={7} />
        {/* KPI tiles without numbers */}
        {["Active campaigns", "Pending proposals", "Content to review"].map((k, i) => (
          <g key={k}>
            <rect x={270 + i * 168} y={164} width={156} height={86} rx={10} fill={C.surface} stroke={C.line} />
            <T x={286 + i * 168} y={188} size={10} fill={C.ink2} mono>
              {k.toUpperCase()}
            </T>
            <Bar x={286 + i * 168} y={204} w={64} h={18} fill={i === 0 ? C.ink : C.lineStrong} r={4} />
            <Bar x={286 + i * 168} y={232} w={100} h={5} />
          </g>
        ))}
        {/* chart */}
        <rect x={270} y={266} width={492} height={250} rx={10} fill={C.surface} stroke={C.line} />
        <T x={288} y={292} size={12} weight={600}>
          Engagement
        </T>
        {[0, 1, 2, 3].map((g) => (
          <path key={g} d={`M288 ${340 + g * 44}H744`} stroke={C.line} strokeDasharray="3 4" />
        ))}
        <path d="M288 470 C340 450 360 410 410 420 S490 380 530 372 S610 330 650 340 S720 300 744 296" fill="none" stroke={C.accent} strokeWidth={2.2} />
        <path d="M288 470 C340 450 360 410 410 420 S490 380 530 372 S610 330 650 340 S720 300 744 296 V500 H288Z" fill={C.accent} opacity={0.07} />
        <path d="M288 486 C350 476 380 460 430 462 S520 440 560 444 S650 420 700 418 S730 410 744 408" fill="none" stroke={C.lineStrong} strokeWidth={1.6} />
        {/* table */}
        <rect x={270} y={532} width={492} height={116} rx={10} fill={C.surface} stroke={C.line} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <circle cx={296} cy={560 + r * 32} r={9} fill={C.muted} />
            <Bar x={316} y={556 + r * 32} w={120 - r * 14} h={8} />
            <Bar x={480} y={556 + r * 32} w={70} h={8} />
            <Badge x={662} y={550 + r * 32} label={r === 0 ? "Live" : r === 1 ? "Review" : "Draft"} tone={r === 0 ? "accent" : "neutral"} />
          </g>
        ))}
        {/* chat panel */}
        <rect x={778} y={164} width={262} height={484} rx={10} fill={C.surface} stroke={C.line} />
        <T x={796} y={190} size={12} weight={600}>
          Messages
        </T>
        <circle cx={1016} cy={186} r={4} fill={C.accent} />
        <T x={1006} y={190} size={9} fill={C.ink2} mono anchor="end">
          LIVE
        </T>
        <path d="M778 206H1040" stroke={C.line} />
        <rect x={796} y={226} width={170} height={44} rx={12} fill={C.muted} />
        <Bar x={810} y={240} w={130} h={6} fill={C.lineStrong} />
        <Bar x={810} y={254} w={90} h={6} fill={C.lineStrong} />
        <rect x={852} y={286} width={170} height={44} rx={12} fill={C.accent} />
        <Bar x={866} y={300} w={140} h={6} fill="#ffffff" />
        <Bar x={866} y={314} w={80} h={6} fill="#ffffff" />
        <rect x={796} y={346} width={150} height={32} rx={12} fill={C.muted} />
        <Bar x={810} y={359} w={110} h={6} fill={C.lineStrong} />
        <g>
          <circle cx={812} cy={400} r={3} fill={C.ink2} opacity={0.5} />
          <circle cx={822} cy={400} r={3} fill={C.ink2} opacity={0.35} />
          <circle cx={832} cy={400} r={3} fill={C.ink2} opacity={0.2} />
        </g>
        <rect x={796} y={598} width={226} height={34} rx={17} fill={C.canvas} stroke={C.line} />
        <T x={812} y={619} size={11} fill={C.ink2}>
          Write a message…
        </T>
        {/* reconnect toast */}
        <rect x={796} y={530} width={226} height={50} rx={10} fill={C.ink} />
        <circle cx={818} cy={555} r={5} fill={C.accent} />
        <T x={834} y={551} size={11} fill={C.surface} weight={600}>
          Back online
        </T>
        <T x={834} y={566} size={10} fill="#BDBDBD">
          Data revalidated, session kept
        </T>
      </Browser>
    </>
  );
}

function Lms() {
  const rows = [
    { t: "Velocity and acceleration", k: "VIDEO", s: "Active", tone: "accent" as const },
    { t: "Equations of motion — notes", k: "PDF", s: "Active", tone: "accent" as const },
    { t: "Distance–time graphs", k: "VIDEO", s: "Active", tone: "accent" as const },
    { t: "Practice set 3", k: "PDF", s: "Inactive", tone: "neutral" as const },
  ];
  const levels = ["Class 10", "Physics", "Ch 3 · Motion", "Concept"];
  const parts = 24;
  const done = 14;
  return (
    <>
      <Browser x={40} y={44} w={1020} h={620} url="lms / admin / content">
        <rect x={40} y={80} width={200} height={584} fill={C.canvas} />
        <path d="M240 80V664" stroke={C.line} />
        <Badge x={58} y={100} label="ADMIN" tone="ink" />
        {["Dashboard", "Classes", "Subjects", "Topics", "Content", "Mentor allocation", "Enrolments", "Users"].map((n, i) => (
          <g key={n}>
            {i === 4 ? <rect x={58} y={136 + i * 36} width={164} height={28} rx={7} fill={C.surface} stroke={C.line} /> : null}
            <rect x={70} y={145 + i * 36} width={10} height={10} rx={3} fill={i === 4 ? C.accent : C.lineStrong} />
            <T x={92} y={154 + i * 36} size={12} fill={i === 4 ? C.ink : C.ink2}>
              {n}
            </T>
          </g>
        ))}
        <T x={270} y={150} size={20} weight={600}>
          Content library
        </T>
        {/* hierarchy navigator: class > subject > chapter > category */}
        {levels.map((l, i) => {
          const x = 270 + i * 118;
          return (
            <g key={l}>
              <rect x={x} y={170} width={108} height={44} rx={8} fill={i === levels.length - 1 ? C.ink : C.surface} stroke={i === levels.length - 1 ? C.ink : C.lineStrong} />
              <T x={x + 12} y={187} size={9} fill={i === levels.length - 1 ? "#BDBDBD" : C.ink2} mono>
                {`LEVEL ${i + 1}`}
              </T>
              <T x={x + 12} y={204} size={11} weight={600} fill={i === levels.length - 1 ? C.surface : C.ink}>
                {l}
              </T>
            </g>
          );
        })}
        {rows.map((r, i) => (
          <g key={r.t}>
            <rect x={270} y={232 + i * 70} width={460} height={58} rx={10} fill={C.surface} stroke={C.line} />
            <rect x={286} y={245 + i * 70} width={32} height={32} rx={8} fill={r.k === "VIDEO" ? C.accentSoft : C.muted} />
            <T x={332} y={259 + i * 70} size={13} weight={600}>
              {r.t}
            </T>
            <T x={332} y={276 + i * 70} size={10} fill={C.ink2} mono>
              {r.k}
            </T>
            <Badge x={730 - 20 - (r.s.length * 6.4 + 20)} y={250 + i * 70} label={r.s} tone={r.tone} />
          </g>
        ))}
        {/* resumable multipart upload panel */}
        <rect x={750} y={170} width={290} height={474} rx={10} fill={C.surface} stroke={C.line} />
        <T x={768} y={196} size={10} fill={C.ink2} mono>
          MULTIPART UPLOAD
        </T>
        <T x={768} y={222} size={13} weight={600}>
          motion-lecture.mp4
        </T>
        <T x={768} y={240} size={10} fill={C.ink2} mono>
          PARTS UPLOADED DIRECT TO STORAGE
        </T>
        {Array.from({ length: parts }).map((_, k) => (
          <rect
            key={k}
            x={768 + (k % 8) * 32}
            y={258 + Math.floor(k / 8) * 32}
            width={26}
            height={26}
            rx={5}
            fill={k < done ? C.accent : k < done + 4 ? C.accentSoft : C.muted}
            stroke={k >= done && k < done + 4 ? C.accent : "none"}
          />
        ))}
        <T x={768} y={380} size={10} fill={C.ink2} mono>
          4 IN FLIGHT · 100 SIGNED PER BATCH
        </T>
        <Bar x={768} y={398} w={254} h={8} fill={C.muted} />
        <Bar x={768} y={398} w={Math.round(254 * 0.55)} h={8} fill={C.accent} />
        <T x={768} y={428} size={11} fill={C.ink2}>
          Progress
        </T>
        <T x={1022} y={428} size={11} anchor="end" weight={600}>
          55%
        </T>
        {[
          ["Resumed", "8 parts already stored"],
          ["Verify", "ETags before completion"],
          ["Cap", "95% until server confirms"],
        ].map(([k, v], i) => (
          <g key={k}>
            <path d={`M768 ${448 + i * 40}H1022`} stroke={C.line} />
            <T x={768} y={472 + i * 40} size={11} fill={C.ink2}>
              {k}
            </T>
            <T x={1022} y={472 + i * 40} size={11} anchor="end" weight={600}>
              {v}
            </T>
          </g>
        ))}
        <rect x={768} y={584} width={254} height={38} rx={19} fill={C.surface} stroke={C.lineStrong} />
        <T x={895} y={607} size={12} anchor="middle">
          Cancel upload
        </T>
      </Browser>
    </>
  );
}

function PublicPortal() {
  const groups = [
    { t: "7. Current address", v: ["District", "Circle", "Halka", "Village"], filled: 4 },
    { t: "8. Father's ancestral home", v: ["District", "Circle", "Halka", "Village"], filled: 2 },
    { t: "9. Place of birth", v: ["District", "Circle", "Halka", "Village"], filled: 0 },
  ];
  return (
    <>
      <Browser x={40} y={44} w={860} h={600} url="citizen / application-form">
        <T x={70} y={124} size={11} fill={C.ink2} mono>
          APPLICATION · ADDRESS DETAILS
        </T>
        <T x={70} y={152} size={20} weight={600}>
          Where you live, and where you are from
        </T>
        {groups.map((g, gi) => {
          const y = 178 + gi * 132;
          return (
            <g key={g.t}>
              <rect x={70} y={y} width={800} height={116} rx={10} fill={gi === 1 ? C.surface : C.canvas} stroke={gi === 1 ? C.accent : C.line} />
              <T x={88} y={y + 26} size={12} weight={600}>
                {g.t}
              </T>
              {g.v.map((label, i) => {
                const x = 88 + i * 194;
                const on = i < g.filled;
                const next = i === g.filled;
                return (
                  <g key={label}>
                    <T x={x} y={y + 52} size={10} fill={C.ink2} mono>
                      {label.toUpperCase()}
                    </T>
                    <rect x={x} y={y + 60} width={176} height={36} rx={8} fill={next ? C.surface : on ? C.surface : C.muted} stroke={next ? C.accent : C.lineStrong} strokeDasharray={on || next ? undefined : "4 4"} />
                    {on ? <Bar x={x + 12} y={y + 74} w={96 - i * 10} h={8} fill={C.lineStrong} /> : null}
                    {next ? (
                      <T x={x + 12} y={y + 83} size={11} fill={C.ink2}>
                        Choose…
                      </T>
                    ) : null}
                    <path d={`M${x + 156} ${y + 75}l4 4 4-4`} stroke={on || next ? C.ink2 : C.lineStrong} strokeWidth={1.4} fill="none" />
                    {i < 3 ? <path d={`M${x + 180} ${y + 78}h10`} stroke={on ? C.accent : C.lineStrong} strokeWidth={1.4} /> : null}
                  </g>
                );
              })}
            </g>
          );
        })}
        <T x={70} y={600} size={11} fill={C.ink2}>
          Changing a level clears every level below it.
        </T>
        <rect x={730} y={582} width={140} height={32} rx={16} fill={C.ink} />
        <T x={800} y={603} size={12} fill={C.surface} anchor="middle" weight={600}>
          Preview
        </T>
      </Browser>
      <Phone x={860} y={150} w={200} h={440}>
        <T x={880} y={208} size={9} fill={C.ink2} mono>
          ACKNOWLEDGEMENT
        </T>
        <rect x={872} y={220} width={176} height={70} rx={10} fill={C.canvas} stroke={C.line} />
        <T x={884} y={242} size={9} fill={C.ink2} mono>
          APPLICATION NO.
        </T>
        <T x={884} y={266} size={15} weight={600} mono>
          ••••-••••
        </T>
        <circle cx={1026} cy={256} r={11} fill={C.accentSoft} />
        <path d="M1021 256l4 4 7-8" stroke={C.accent} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {["Applicant", "Family", "Addresses", "Documents"].map((l, i) => (
          <g key={l}>
            <T x={872} y={322 + i * 32} size={11} fill={C.ink2}>
              {l}
            </T>
            <Bar x={958} y={315 + i * 32} w={80 - i * 8} h={7} fill={C.lineStrong} />
            <path d={`M872 ${334 + i * 32}H1048`} stroke={C.line} />
          </g>
        ))}
        <T x={872} y={468} size={9} fill={C.ink2} mono>
          NEXT: CIRCLE OFFICER REVIEW
        </T>
        <Bar x={872} y={478} w={150} h={6} />
        <Bar x={872} y={490} w={120} h={6} />
        <rect x={872} y={518} width={176} height={36} rx={18} fill={C.ink} />
        <T x={960} y={541} size={12} fill={C.surface} anchor="middle" weight={600}>
          Print receipt
        </T>
      </Phone>
    </>
  );
}

function Reorder() {
  const sections = [
    { t: "Healthy", dot: "#3F9B6B", rows: [["Product", "10", "40"], ["Product", "12", "36"]] },
    { t: "Review", dot: "#C9922E", rows: [["Product", "6", "18"]] },
    { t: "Critical", dot: "#C8553D", rows: [["Product", "10", "0"]] },
  ];
  let y = 236;
  return (
    <>
      <Browser x={40} y={44} w={1020} h={620} url="oms / reorder">
        {/* filter bar */}
        <T x={70} y={124} size={20} weight={600}>
          Purchase orders
        </T>
        {[
          { l: "Companies", v: "3 selected" },
          { l: "Horizon", v: "15 days" },
          { l: "Stock date", v: "Closing stock" },
        ].map((f, i) => (
          <g key={f.l}>
            <T x={70 + i * 166} y={152} size={9} fill={C.ink2} mono>
              {f.l.toUpperCase()}
            </T>
            <rect x={70 + i * 166} y={160} width={154} height={32} rx={8} fill={C.surface} stroke={C.lineStrong} />
            <T x={82 + i * 166} y={180} size={12}>
              {f.v}
            </T>
          </g>
        ))}
        <rect x={570} y={160} width={160} height={32} rx={16} fill={C.ink} />
        <T x={650} y={180} size={12} fill={C.surface} anchor="middle" weight={600}>
          Generate orders
        </T>
        {/* company accordion */}
        <rect x={70} y={208} width={660} height={436} rx={10} fill={C.surface} stroke={C.line} />
        <rect x={70} y={208} width={660} height={40} rx={10} fill={C.canvas} />
        <path d="M70 248H730" stroke={C.line} />
        <path d="M88 224l5 5 5-5" stroke={C.ink2} strokeWidth={1.5} fill="none" />
        <T x={108} y={233} size={13} weight={600}>
          Company A
        </T>
        <rect x={560} y={216} width={156} height={24} rx={12} fill={C.surface} stroke={C.lineStrong} />
        <T x={638} y={232} size={11} anchor="middle" weight={600}>
          Download ZIP
        </T>
        <T x={92} y={272} size={9} fill={C.ink2} mono>
          SKU
        </T>
        <T x={430} y={272} size={9} fill={C.ink2} mono anchor="end">
          MULTIPLE
        </T>
        <T x={600} y={272} size={9} fill={C.ink2} mono anchor="middle">
          ORDER QTY
        </T>
        {sections.map((sec) => {
          y += 50;
          const top = y;
          y += sec.rows.length * 40;
          return (
            <g key={sec.t}>
              <circle cx={96} cy={top} r={5} fill={sec.dot} />
              <T x={110} y={top + 4} size={12} weight={600}>
                {sec.t}
              </T>
              <path d={`M88 ${top + 14}H712`} stroke={C.line} />
              {sec.rows.map((r, k) => {
                const ry = top + 34 + k * 40;
                const focus = sec.t === "Review";
                return (
                  <g key={k}>
                    <rect x={92} y={ry - 12} width={18} height={18} rx={4} fill={C.muted} />
                    <Bar x={120} y={ry - 7} w={170 - k * 30} h={8} fill={C.lineStrong} />
                    <T x={430} y={ry + 2} size={12} mono anchor="end" fill={C.ink2}>
                      ×{r[1]}
                    </T>
                    <rect x={540} y={ry - 14} width={120} height={26} rx={13} fill={C.surface} stroke={focus ? C.accent : C.lineStrong} />
                    <T x={556} y={ry + 4} size={13} fill={C.ink2} anchor="middle">
                      −
                    </T>
                    <T x={600} y={ry + 4} size={12} anchor="middle" mono weight={600}>
                      {r[2]}
                    </T>
                    <T x={644} y={ry + 4} size={13} fill={C.ink2} anchor="middle">
                      +
                    </T>
                    {focus ? (
                      <T x={530} y={ry + 26} size={9} fill={C.accent} mono anchor="end">
                        ROUNDED TO NEAREST MULTIPLE
                      </T>
                    ) : null}
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* import status panel */}
        <rect x={750} y={160} width={290} height={484} rx={10} fill={C.surface} stroke={C.line} />
        <T x={770} y={186} size={10} fill={C.ink2} mono>
          UPLOAD STATUS
        </T>
        {[
          { f: "closing-stock.csv", s: "Completed", tone: "accent" as const },
          { f: "sales-history.csv", s: "Processing", tone: "ink" as const },
          { f: "purchase-history.csv", s: "Queued", tone: "neutral" as const },
        ].map((u, i) => (
          <g key={u.f}>
            <rect x={770} y={202 + i * 64} width={250} height={52} rx={8} fill={i === 1 ? C.canvas : C.surface} stroke={C.line} />
            <rect x={784} y={216 + i * 64} width={22} height={24} rx={4} fill={C.muted} />
            <T x={816} y={226 + i * 64} size={12}>
              {u.f}
            </T>
            <Bar x={816} y={234 + i * 64} w={70} h={5} />
            <Badge x={1006 - (u.s.length * 6.4 + 20)} y={218 + i * 64} label={u.s} tone={u.tone} />
          </g>
        ))}
        <rect x={770} y={404} width={250} height={92} rx={8} fill={C.ink} />
        <circle cx={790} cy={426} r={5} fill={C.accent} />
        <T x={804} y={430} size={12} fill={C.surface} weight={600}>
          Still processing
        </T>
        <T x={790} y={452} size={10} fill="#BDBDBD">
          The server is busy with a large file.
        </T>
        <T x={790} y={468} size={10} fill="#BDBDBD">
          Your upload is safe. Check back shortly.
        </T>
        <rect x={770} y={512} width={250} height={34} rx={17} fill={C.surface} stroke={C.lineStrong} />
        <T x={895} y={534} size={12} anchor="middle">
          Refresh status
        </T>
        <rect x={770} y={556} width={250} height={34} rx={17} fill={C.surface} stroke={C.lineStrong} />
        <T x={895} y={578} size={12} anchor="middle">
          Preview file
        </T>
        <T x={770} y={620} size={9} fill={C.ink2} mono>
          CSV ONLY · CHECKED BEFORE UPLOAD
        </T>
      </Browser>
    </>
  );
}

function Workflow() {
  const steps = ["Land record", "Plots & area", "Applicant", "Preview", "Submit"];
  const plots = [
    { no: "•••1", area: "12.66", on: true },
    { no: "•••4", area: "8.20", on: true },
    { no: "•••7", area: "5.00", on: false },
  ];
  return (
    <>
      <Browser x={40} y={44} w={860} h={600} url="citizen / application-form">
        {/* step tabs */}
        {steps.map((st, i) => (
          <g key={st}>
            <rect x={64 + i * 164} y={100} width={152} height={34} rx={8} fill={i === 1 ? C.ink : i === 0 ? C.accentSoft : C.surface} stroke={i > 1 ? C.lineStrong : "none"} />
            <T x={78 + i * 164} y={122} size={11} fill={i === 1 ? C.surface : i === 0 ? C.accent : C.ink2} weight={i === 1 ? 600 : 500}>
              {`${i + 1}. ${st}`}
            </T>
          </g>
        ))}
        <T x={198} y={122} size={9} fill={C.accent} mono anchor="end">
          LOCKED
        </T>
        {/* record grid */}
        {["Jamabandi", "District", "Circle", "Mauja"].map((k, i) => (
          <g key={k}>
            <T x={64 + i * 205} y={166} size={9} fill={C.ink2} mono>
              {k.toUpperCase()}
            </T>
            <Bar x={64 + i * 205} y={176} w={120 - i * 8} h={9} fill={C.lineStrong} />
          </g>
        ))}
        {/* plot table */}
        <rect x={64} y={204} width={812} height={180} rx={10} fill={C.surface} stroke={C.line} />
        {["", "PLOT", "KHATA", "RECORD AREA", "CONVERT (DEC.)"].map((h, i) => (
          <T key={h || i} x={[84, 120, 260, 400, 640][i]} y={228} size={9} fill={C.ink2} mono>
            {h}
          </T>
        ))}
        <path d="M64 240H876" stroke={C.line} />
        {plots.map((pl, k) => {
          const y = 270 + k * 40;
          return (
            <g key={pl.no}>
              <rect x={84} y={y - 11} width={16} height={16} rx={4} fill={pl.on ? C.accent : C.surface} stroke={pl.on ? C.accent : C.lineStrong} />
              {pl.on ? <path d={`M88 ${y - 3}l3 3 6-6`} stroke={C.surface} strokeWidth={1.6} fill="none" /> : null}
              <T x={120} y={y + 2} size={12} mono>
                {pl.no}
              </T>
              <Bar x={260} y={y - 5} w={60} h={8} />
              <T x={400} y={y + 2} size={11} fill={C.ink2} mono>
                {`0 A | ${pl.area} D | 0 H`}
              </T>
              <rect x={640} y={y - 14} width={110} height={26} rx={6} fill={pl.on ? C.surface : C.muted} stroke={k === 0 ? C.accent : C.lineStrong} />
              {pl.on ? (
                <T x={652} y={y + 4} size={12} mono weight={600}>
                  {k === 0 ? "10.5" : "8.2"}
                </T>
              ) : null}
            </g>
          );
        })}
        <T x={640} y={378} size={9} fill={C.accent} mono>
          ≤ 12.66 DEC. ON RECORD
        </T>
        {/* boundaries */}
        <T x={64} y={414} size={12} weight={600}>
          Boundaries of plot •••1
        </T>
        {["North", "South", "East", "West"].map((d, i) => (
          <g key={d}>
            <T x={64 + i * 205} y={440} size={9} fill={C.ink2} mono>
              {d.toUpperCase()}
            </T>
            <rect x={64 + i * 205} y={448} width={190} height={32} rx={8} fill={C.canvas} stroke={C.lineStrong} />
            <Bar x={76 + i * 205} y={461} w={90 - i * 10} h={7} fill={C.lineStrong} />
          </g>
        ))}
        <T x={64} y={512} size={9} fill={C.ink2} mono>
          PURPOSE
        </T>
        <rect x={64} y={520} width={395} height={32} rx={8} fill={C.surface} stroke={C.lineStrong} />
        <T x={76} y={541} size={12}>
          Residential
        </T>
        <rect x={480} y={520} width={190} height={32} rx={8} fill={C.surface} stroke={C.lineStrong} />
        <T x={575} y={541} size={12} anchor="middle">
          + Add Jamabandi
        </T>
        <path d="M40 584H900" stroke={C.line} />
        <rect x={726} y={598} width={150} height={32} rx={16} fill={C.ink} />
        <T x={801} y={619} size={12} fill={C.surface} anchor="middle" weight={600}>
          Save & next
        </T>
      </Browser>
      <Phone x={860} y={150} w={200} h={440}>
        <T x={880} y={208} size={9} fill={C.ink2} mono>
          MY APPLICATIONS
        </T>
        <rect x={872} y={220} width={176} height={210} rx={10} fill={C.surface} stroke={C.line} />
        <rect x={872} y={220} width={176} height={34} rx={10} fill={C.accentSoft} />
        <T x={884} y={242} size={11} fill={C.accent} weight={600}>
          Submitted
        </T>
        <Badge x={990} y={228} label="Paid" tone="accent" />
        <T x={884} y={276} size={9} fill={C.ink2} mono>
          APPLICATION
        </T>
        <T x={884} y={294} size={13} mono weight={600}>
          ••••-••••
        </T>
        {["Payment history", "Download certificate"].map((l, i) => (
          <g key={l}>
            <rect x={884} y={316 + i * 46} width={152} height={34} rx={17} fill={i === 1 ? C.ink : C.surface} stroke={i === 1 ? "none" : C.lineStrong} />
            <T x={960} y={337 + i * 46} size={11} fill={i === 1 ? C.surface : C.ink} anchor="middle" weight={600}>
              {l}
            </T>
          </g>
        ))}
        <rect x={872} y={446} width={176} height={92} rx={10} fill={C.canvas} stroke={C.line} />
        <T x={884} y={468} size={9} fill={C.ink2} mono>
          ATTEMPT 1 · PENDING
        </T>
        <Bar x={884} y={480} w={110} h={6} />
        <rect x={884} y={498} width={90} height={26} rx={13} fill={C.surface} stroke={C.accent} />
        <T x={929} y={515} size={11} fill={C.accent} anchor="middle" weight={600}>
          Reverify
        </T>
      </Phone>
    </>
  );
}

const visuals: Record<VisualKind, { node: () => ReactNode; label: string }> = {
  registration: {
    node: Registration,
    label: "Schematic of a seven-step exam registration form on the photo, signature and documents step, with a phone showing a payment checked by transaction ID.",
  },
  dashboard: {
    node: Dashboard,
    label: "Schematic of a brand dashboard with a role switcher, campaign charts, a live messages panel and a back-online notice.",
  },
  lms: {
    node: Lms,
    label: "Schematic of an LMS content library with a class, subject, chapter and category navigator, and a resumable multipart video upload panel.",
  },
  reorder: {
    node: Reorder,
    label: "Schematic of a purchase-order screen with a company accordion split into healthy, review and critical sections with quantity steppers, beside an upload status panel showing a still-processing notice.",
  },
  "public-portal": {
    node: PublicPortal,
    label: "Schematic of a citizen application form with three district, circle, halka and village address cascades, and a phone showing a printable acknowledgement with an application number.",
  },
  workflow: {
    node: Workflow,
    label: "Schematic of a five-step land conversion application on the plots and area step, with plot selection, area limits and boundaries, and a phone showing a paid application with payment history, reverify and certificate download.",
  },
};

export const visualKinds = Object.keys(visuals) as VisualKind[];
export const visualLabel = (kind: VisualKind) => `Illustrative schematic, not a product screenshot. ${visuals[kind].label}`;

export function ProjectVisual({ kind, className = "", priority = false }: { kind: VisualKind; className?: string; priority?: boolean }) {
  const v = visuals[kind];
  const Node = v.node;
  return (
    <svg
      viewBox="0 0 1100 710"
      role="img"
      aria-label={`Illustrative schematic, not a product screenshot. ${v.label}`}
      className={`block h-auto w-full ${className}`}
      data-priority={priority || undefined}
      preserveAspectRatio="xMidYMid meet"
    >
      <Node />
    </svg>
  );
}
