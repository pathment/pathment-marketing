import {
  ArrowRight,
  Brain,
  Check,
  ClipboardList,
  FolderOpen,
  MessagesSquare,
  Sheet,
} from "lucide-react";
import { Reveal } from "./Reveal";

/** What a program usually runs on today, each doing one job badly. */
const before = [
  { icon: Sheet, tool: "A spreadsheet", job: "for the roster" },
  { icon: ClipboardList, tool: "An intake form", job: "for applications" },
  { icon: MessagesSquare, tool: "A group chat", job: "for support" },
  { icon: FolderOpen, tool: "A shared folder", job: "for submissions" },
  { icon: Brain, tool: "Someone's memory", job: "for who approved what" },
] as const;

/** The same five jobs, as parts of one record. */
const after = [
  "Members, cohorts and mentor-led clans",
  "Applications, assessments and placement",
  "Messages, check-ins and community feeds",
  "Submissions, reviews and roadblocks",
  "Every decision, with who made it and when",
] as const;

export function ReplaceStack() {
  return (
    <section id="why" aria-labelledby="why-heading" className="scroll-mt-20 border-b border-line bg-white">
      <div className="shell py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
            What it replaces
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-serif text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.1] tracking-[-0.025em] text-ink"
          >
            Five tools and a memory, replaced by one record.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-muted">
            Mentorship rarely fails in the session. It fails between them, in
            the follow-up nobody owns and the progress nobody can prove.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
          <Reveal>
            <div className="h-full rounded-[1.1rem] border border-line bg-[#fafafa] p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Today
              </p>
              <ul className="mt-5 space-y-3">
                {before.map((item) => (
                  <li key={item.tool} className="flex items-center gap-3 text-[14px] text-ink">
                    <item.icon className="h-4 w-4 shrink-0 text-muted" />
                    <span>
                      <span className="font-medium">{item.tool}</span>{" "}
                      <span className="text-muted">{item.job}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-6 text-muted">
                The program lead finds out someone was stuck for a month at the
                retro, when it is already too late to help.
              </p>
            </div>
          </Reveal>

          <div
            aria-hidden
            className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink lg:self-center"
          >
            <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
          </div>

          <Reveal delay={0.1}>
            <div className="h-full rounded-[1.1rem] border border-line bg-[#0a0a0a] p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                With Pathment
              </p>
              <ul className="mt-5 space-y-3">
                {after.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14.5px] text-white">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[#0a0a0a]">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-6 text-white/55">
                The roadmap, the submission, the review and the roadblock live
                on one record, visible to the person who needs it, when they
                need it.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
