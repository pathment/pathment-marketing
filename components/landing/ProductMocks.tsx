import Image from "next/image";
import { people } from "../demo/demo-data";

function WindowChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-black/8 bg-white shadow-[0_28px_60px_-36px_rgba(15,23,42,0.55)]">
      <div className="flex items-center gap-2 border-b border-[#eceef1] bg-[#f7f8f9] px-3 py-2">
        <span className="flex gap-1" aria-hidden>
          <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <i className="h-2 w-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto truncate font-mono text-[10px] text-[#8b95a5]">{title}</span>
        <span className="w-8" aria-hidden />
      </div>
      {children}
    </div>
  );
}

function Stage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-b-[14px] px-4 py-5 sm:px-6 sm:py-7 ${className}`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(0,118,108,0.14), transparent 55%), linear-gradient(180deg, #eef3f2 0%, #e7eceb 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#c5d0cd 0.8px, transparent 0.8px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function Stat({
  label,
  value,
  tint,
}: {
  label: string;
  value: string;
  tint: string;
}) {
  return (
    <div className={`rounded-[12px] ${tint} px-3 py-2.5`}>
      <p className="text-[10px] font-medium text-[#3d4a46]/80">{label}</p>
      <p className="mt-1 text-[22px] font-semibold tracking-[-0.04em] text-[#14171c]">{value}</p>
    </div>
  );
}

function Avatar({ person, size = 28 }: { person: keyof typeof people; size?: number }) {
  const p = people[person];
  return (
    <Image
      src={p.image}
      alt=""
      width={size}
      height={size}
      className="rounded-full object-cover ring-1 ring-black/5"
    />
  );
}

/** Coded mentor cockpit using demo persona Aisha — no blurry live captures. */
export function MentorCockpitMock() {
  return (
    <WindowChrome title="app.pathment.me · mentor cockpit">
      <Stage>
        <div className="overflow-hidden rounded-[16px] border border-white/70 bg-white shadow-[0_16px_40px_-28px_rgba(15,23,42,0.5)]">
          <div className="bg-[linear-gradient(115deg,#00514d,#00807a)] px-5 py-4 text-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[18px] font-medium tracking-tight">
                  Good to see you, {people.aisha.name.split(" ")[0]}
                </p>
                <p className="mt-1 text-[12px] text-white/75">20 mentees in your cohort</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="rounded-lg border border-white/25 bg-white/10 px-2.5 py-1.5 text-[11px] font-medium">
                  + Assign task
                </span>
                <span className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#00514d]">
                  Start weekly review
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:p-4">
            <Stat label="Awaiting review" value="4" tint="bg-[#d9f3e8]" />
            <Stat label="Needs attention" value="14" tint="bg-[#e8e3f7]" />
            <Stat label="Open roadblocks" value="3" tint="bg-[#f7efd8]" />
            <Stat label="Cohort on-time" value="95%" tint="bg-[#f8e4d8]" />
          </div>
          <div className="border-t border-[#eceef1] px-4 py-3">
            <p className="text-[11px] font-semibold text-[#14171c]">Your next check-ins</p>
            <ul className="mt-2 space-y-2">
              {(
                [
                  ["priya", "3 awaiting review · Progress slipping"],
                  ["elif", "2 awaiting review · Progress slipping"],
                  ["maya", "Momentum steady · Plan a check-in"],
                ] as const
              ).map(([key, detail]) => (
                <li key={key} className="flex items-center gap-2.5 rounded-[10px] border border-[#eceef1] px-2.5 py-2">
                  <Avatar person={key} />
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-[#14171c]">{people[key].name}</p>
                    <p className="truncate text-[11px] text-[#5f6978]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Stage>
    </WindowChrome>
  );
}

/** Coded mentee week view — Maya demo persona. */
export function MenteeWeekMock() {
  return (
    <WindowChrome title="app.pathment.me · this week">
      <Stage>
        <div className="overflow-hidden rounded-[16px] border border-white/70 bg-white shadow-[0_16px_40px_-28px_rgba(15,23,42,0.5)]">
          <div className="bg-[linear-gradient(115deg,#00514d,#00807a)] px-5 py-4 text-white">
            <p className="text-[17px] font-medium tracking-tight">
              Keep moving forward, {people.maya.name.split(" ")[0]}
            </p>
            <p className="mt-1 text-[12px] text-white/75">
              Your next step, your progress, and your people.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:p-4">
            <Stat label="Ready to work on" value="2" tint="bg-[#d9f3e8]" />
            <Stat label="With your mentor" value="0" tint="bg-[#e8e3f7]" />
            <Stat label="Completed" value="21" tint="bg-[#f7efd8]" />
            <Stat label="Needs another look" value="0" tint="bg-[#f8e4d8]" />
          </div>
          <div className="border-t border-[#eceef1] px-4 py-3">
            <p className="text-[11px] font-semibold text-[#8b95a5]">Next up</p>
            <p className="mt-1 text-[13px] font-semibold text-[#14171c]">
              File uploads, validation & rate limiting
            </p>
            <p className="mt-1 text-[11px] text-[#5f6978]">Practical · Due 9/27/2026</p>
          </div>
        </div>
      </Stage>
    </WindowChrome>
  );
}

/** Coded review queue — demo data only. */
export function ReviewQueueMock() {
  const rows = [
    { person: "priya" as const, task: "Node fundamentals", wait: "7d" },
    { person: "elif" as const, task: "REST API skeleton", wait: "2d" },
    { person: "maya" as const, task: "React data fetching", wait: "6h" },
  ];
  return (
    <WindowChrome title="app.pathment.me · review queue">
      <Stage>
        <div className="overflow-hidden rounded-[16px] border border-white/70 bg-white p-4 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.5)]">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-[#14171c]">Waiting on you</p>
            <span className="rounded-full bg-[#f4f4f5] px-2 py-0.5 text-[10px] font-medium text-[#5f6978]">
              Oldest first
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {rows.map((row) => (
              <li
                key={row.person}
                className="flex items-center gap-3 rounded-[12px] border border-[#eceef1] px-3 py-2.5"
              >
                <Avatar person={row.person} size={32} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-[#14171c]">
                    {people[row.person].name}
                  </p>
                  <p className="truncate text-[11px] text-[#5f6978]">{row.task}</p>
                </div>
                <span className="rounded-md bg-[#f7efd8] px-2 py-1 text-[10px] font-semibold text-[#7a5c1e]">
                  {row.wait}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <span className="rounded-lg bg-[#0a0a0a] px-3 py-1.5 text-[11px] font-semibold text-white">
              Approve
            </span>
            <span className="rounded-lg border border-[#eceef1] px-3 py-1.5 text-[11px] font-semibold text-[#14171c]">
              Request changes
            </span>
          </div>
        </div>
      </Stage>
    </WindowChrome>
  );
}

/** Coded progress panel — Maya demo. */
export function ProgressMock() {
  return (
    <WindowChrome title="app.pathment.me · my progress">
      <Stage>
        <div className="overflow-hidden rounded-[16px] border border-white/70 bg-white p-4 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.5)]">
          <div className="flex items-center gap-3">
            <Avatar person="maya" size={36} />
            <div>
              <p className="text-[13px] font-semibold text-[#14171c]">{people.maya.name}</p>
              <p className="text-[11px] text-[#5f6978]">MERN Stack Mastery · 66%</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Stat label="On-time" value="100%" tint="bg-[#d9f3e8]" />
            <Stat label="Roadblocks" value="0" tint="bg-[#f7efd8]" />
            <Stat label="Approved" value="21" tint="bg-[#e8e3f7]" />
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-[10px] text-[#5f6978]">
              <span>Roadmap progress</span>
              <span>21 / 32 steps</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#eceef1]">
              <div className="h-full w-[66%] rounded-full bg-[#00766c]" />
            </div>
          </div>
        </div>
      </Stage>
    </WindowChrome>
  );
}
