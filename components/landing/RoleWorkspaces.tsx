"use client";

import Image from "next/image";
import Link from "next/link";
import { GooglePlayButton } from "./GooglePlayButton";
import { ArrowRight, Check, GraduationCap, UserCog, Users } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { roleWorkspaces } from "./site-content";
import { TrackedLink } from "./TrackedLink";

const tabIcons = { admin: UserCog, mentor: GraduationCap, mentee: Users } as const;

/**
 * The same program looks correct from three different seats, so the section
 * lets the visitor switch seats instead of averaging them into one dashboard.
 */
export function RoleWorkspaces() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const workspace = roleWorkspaces[active];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = roleWorkspaces.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="workspaces"
      aria-labelledby="workspaces-heading"
      className="relative scroll-mt-20 overflow-hidden border-y border-line bg-soft"
    >
      <div className="shell relative grid gap-8 py-14 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10 lg:py-20">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
            Roles
          </p>
          <h2
            id="workspaces-heading"
            className="mt-3 font-serif text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.12] tracking-[-0.025em] text-ink"
          >
            A workspace that works for everyone in your program.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted">
            Give admins, mentors and mentees the right tools, in one connected
            workspace.
          </p>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div
            role="tablist"
            aria-label="Choose a Pathment role"
            className="mx-auto flex w-full max-w-md rounded-full border border-line bg-surface p-1 shadow-[0_10px_30px_-22px_rgba(7,42,32,0.6)]"
          >
            {roleWorkspaces.map((item, index) => {
              const selected = index === active;
              const Icon = tabIcons[item.id];
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`workspace-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`workspace-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={onTabKeyDown}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-brand-600 text-white"
                      : "text-ink/80 hover:bg-soft"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`workspace-panel-${workspace.id}`}
            aria-labelledby={`workspace-tab-${workspace.id}`}
            className="mt-6"
          >
            <Image
              key={workspace.image}
              src={workspace.image}
              alt={workspace.alt}
              width={workspace.width}
              height={workspace.height}
              unoptimized
              className="h-auto w-full rounded-2xl border border-line shadow-[0_30px_70px_-45px_rgba(7,42,32,0.55)]"
            />
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
            {workspace.audience}
          </h3>
          <ul className="mt-4 space-y-3">
            {workspace.highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-5 text-ink/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          <TrackedLink
            href={`/demo?role=${workspace.id}`}
            eventName="demo_role_selected"
            eventProperties={{ role: workspace.id, source: "workspaces" }}
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Try the {workspace.label.toLowerCase()} workspace
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </TrackedLink>
        </div>
      </div>

      {/* The same record on Android: one row, not a section of its own. */}
      <div id="mobile" className="relative scroll-mt-24 border-t border-line bg-white/60 dark:bg-black/40">
        <div className="shell flex flex-col items-center gap-8 py-10 sm:flex-row sm:gap-10 lg:gap-16 lg:py-14">
          <div className="lp-phone w-56 shrink-0 sm:w-60">
            <Image
              src="/mobile/app-mentee-home.webp"
              alt="A mentee's home screen in the Pathment Android app: 90% complete, 15 points ahead of pace, with the next task ready to continue."
              width={824}
              height={1784}
              unoptimized
              className="h-auto w-full"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="font-display text-lg font-semibold tracking-tight text-ink">
              Every role, on the same record, from an Android phone.
            </p>
            <p className="mt-1 text-sm leading-6 text-muted">
              Mentors review and approve between meetings; mentees see their next
              step; admins clear the intake queue on the go.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-2 sm:items-end">
            <GooglePlayButton source="roles_android_row" />
            <Link
              href="/demo?device=mobile"
              className="text-[13px] font-semibold text-ink underline-offset-4 hover:underline"
            >
              Try it in your browser
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
