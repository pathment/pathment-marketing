"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Building2, Check, GraduationCap, HeartHandshake, Users } from "lucide-react";

interface Chapter {
  id: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  /** A close-up of the real app on fictional demo data, 1520 by 1140. */
  screen: string;
  alt: string;
}

const chapters: Chapter[] = [
  {
    id: "apply",
    kicker: "Launch",
    title: "Applications in, honestly assessed.",
    body: "Share an apply link. Each applicant takes the assessment for their level, and AI review reads their GitHub before you do.",
    points: ["Apply links and assessments by level", "Proctored video and audio answers", "AI review you can always overrule"],
    screen: "/product/screens/step-applicant.webp",
    alt: "An applicant's answers open in Pathment, with buttons to reject, mark as maybe or accept.",
  },
  {
    id: "place",
    kicker: "Place",
    title: "Cohorts out, in mentor-led clans.",
    body: "Accept the strongest applicants and place them in one step. Every mentee lands in a small clan with a roadmap and one obvious next task.",
    points: ["Accept, invite and place in one flow", "Small clans with a named mentor", "Roadmaps that move on approval"],
    screen: "/product/screens/step-placement.webp",
    alt: "Five accepted applicants, each with a suggested clan, its mentor and the seats left, ready to place together.",
  },
  {
    id: "review",
    kicker: "Run",
    title: "Every submission gets a reviewer.",
    body: "Mentors open to whoever has waited longest and approve or ask for changes on the work itself. Roadblocks reach the program lead before they become dropouts.",
    points: ["A review queue ranked by waiting time", "Feedback attached to the work", "Roadblocks escalate on their own"],
    screen: "/product/screens/step-queue.webp",
    alt: "A mentor's approvals queue, oldest first, with four submissions waiting between nine hours and three days.",
  },
  {
    id: "prove",
    kicker: "Prove",
    title: "Outcomes with the evidence attached.",
    body: "Certificates and badges come from approved work. Completion and at-risk signals tell you where to spend next week, and give funders evidence, not anecdotes.",
    points: ["Certificates earned, not typed", "Completion and at-risk insights", "Reports from the decision history"],
    screen: "/product/screens/step-report.webp",
    alt: "A cohort report scoring 79 out of 100, with mentees on track, on-time delivery and work quality.",
  },
];

const audiences = [
  { icon: GraduationCap, label: "Fellowships & bootcamps" },
  { icon: Building2, label: "Company trainee programs" },
  { icon: Users, label: "Universities & career services" },
  { icon: HeartHandshake, label: "Communities & nonprofits" },
] as const;

/** The stage behind each chapter's screen. */
function Stage({ index }: { index: number }) {
  const chapter = chapters[index];
  return (
    <div className="rounded-3xl border border-line bg-[var(--lp-tint)] p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between px-1 text-[12px] font-medium text-muted">
        <span>Spring 2026 Cohort</span>
        <span className="numeric">
          Step {index + 1} of {chapters.length}
        </span>
      </div>
      <Image
        src={chapter.screen}
        alt={chapter.alt}
        width={1520}
        height={1140}
        unoptimized
        className="h-auto w-full rounded-2xl border border-line"
      />
    </div>
  );
}

/**
 * One cohort, followed from application to certificate. On wide screens the
 * chapters scroll past a sticky product view that changes with them; on
 * phones each chapter carries its own view inline.
 */
export function Journey() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = refs.current.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActive(index);
        }
      },
      // A chapter is "current" while it crosses the middle of the screen.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-20 border-b border-line bg-white">
      <div className="shell py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-serif text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.1] tracking-[-0.025em] text-ink"
          >
            One cohort, from application to certificate.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            Follow the Spring 2026 cohort through Pathment. Every step lands on
            the same record, so nothing is copied between tools.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
          <ol className="relative">
            {/* The thread that ties the chapters together. */}
            <span aria-hidden className="absolute bottom-6 left-[15px] top-6 hidden w-px bg-line lg:block" />
            {chapters.map((chapter, index) => {
              const current = index === active;
              return (
                <li
                  key={chapter.id}
                  ref={(node) => {
                    refs.current[index] = node;
                  }}
                  className="relative pb-14 last:pb-0 lg:flex lg:min-h-[46vh] lg:items-center lg:pb-0 lg:pl-14"
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 hidden h-8 w-8 place-items-center rounded-full border text-[12px] font-bold transition-colors duration-300 lg:top-1/2 lg:grid lg:-translate-y-1/2 ${
                      current
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-line bg-white text-muted"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className={`transition-opacity duration-300 lg:opacity-40 ${current ? "lg:!opacity-100" : ""}`}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {String(index + 1).padStart(2, "0")} · {chapter.kicker}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.5rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-7 text-muted">{chapter.body}</p>
                    <ul className="mt-4 space-y-2">
                      {chapter.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[14px] text-ink/85">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.75} />
                          {point}
                        </li>
                      ))}
                    </ul>
                    {/* Phones: the view sits with its chapter. */}
                    <div className="mt-6 lg:hidden">
                      <Stage index={index} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Wide screens: one sticky view that changes with the chapter. */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative">
                {chapters.map((chapter, index) => (
                  <div
                    key={chapter.id}
                    aria-hidden={index !== active}
                    className={`transition-all duration-500 ${
                      index === active
                        ? "relative translate-y-0 opacity-100"
                        : "pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0"
                    }`}
                  >
                    <Stage index={index} />
                  </div>
                ))}
              </div>
              <ol aria-hidden className="mt-4 flex justify-center gap-1.5">
                {chapters.map((chapter, index) => (
                  <li
                    key={chapter.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === active ? "w-6 bg-brand-600" : "w-1.5 bg-line"
                    }`}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Who it is for. Anchored so the Solutions menu has a destination. */}
        <div
          id="audiences"
          className="mt-16 flex scroll-mt-24 flex-col items-center gap-4 border-t border-line pt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Built for
          </span>
          {audiences.map((audience) => (
            <span key={audience.label} className="inline-flex items-center gap-2 text-sm font-medium text-ink/80">
              <audience.icon className="h-4 w-4 text-ink" />
              {audience.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
