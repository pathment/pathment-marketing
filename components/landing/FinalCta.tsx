import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { APP_REGISTER_URL } from "../../lib/links";
import { TrackedLink } from "./TrackedLink";

export function FinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="scroll-mt-20 bg-white pb-12 lg:pb-16"
    >
      <div className="shell">
        <div className="rounded-[1.5rem] bg-[#0a0a0a] px-6 py-14 text-center sm:px-10 lg:py-16">
          <h2
            id="final-cta-heading"
            className="mx-auto max-w-[14ch] font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em] text-white"
          >
            Your next cohort deserves a better way to run.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-6 text-white/65">
            Bring admissions, roadmaps, reviews and certificates onto one record.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <TrackedLink
              href="/demo"
              eventName="demo_started"
              eventProperties={{ source: "final_cta" }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold tracking-[-0.01em] text-[#0a0a0a] transition hover:bg-white/90"
            >
              <PlayCircle className="h-[1.1rem] w-[1.1rem]" />
              Explore live demo
            </TrackedLink>
            <TrackedLink
              href={APP_REGISTER_URL}
              eventName="organization_signup_clicked"
              eventProperties={{ source: "final_cta" }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-[14px] font-semibold tracking-[-0.01em] text-white transition hover:border-white/50"
            >
              Start for free
              <ArrowUpRight className="h-4 w-4" />
            </TrackedLink>
          </div>

          <p className="mt-6 text-[13px] text-white/50">
            Prefer to talk first?{" "}
            <Link
              href="/contact"
              className="font-medium text-white/80 underline-offset-4 hover:underline"
            >
              Tell us about your program
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
