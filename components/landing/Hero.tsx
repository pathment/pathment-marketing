import Image from "next/image";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { APP_REGISTER_URL } from "../../lib/links";
import { HeroDither } from "./HeroDither";
import { ProductFrame } from "./ProductFrame";
import { proof } from "./site-content";
import { TrackedLink } from "./TrackedLink";

/**
 * YC-style hero (Context / Conduit): white field, short claim, black CTAs,
 * and a real clan review screen on fictional demo data.
 */
export function Hero() {
  const members = proof.metrics[0];

  return (
    <section className="relative isolate overflow-hidden bg-canvas">
      <HeroDither />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,118,108,0.08),transparent_55%)]"
      />

      <div className="shell relative pt-16 text-center sm:pt-20 lg:pt-24">
        <a
          href="#proof"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink/80 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:border-ink/20"
        >
          <Image
            src="/brand/dev-weekends.png"
            alt=""
            width={40}
            height={40}
            className="h-5 w-5 rounded-full"
          />
          <span>
            <span className="hidden sm:inline">Dev Weekends runs on Pathment</span><span className="sm:hidden">Dev Weekends</span>
            <span className="mx-1.5 text-muted">·</span>
            <span className="numeric whitespace-nowrap text-ink">{members.value} members</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <h1 className="mx-auto mt-7 max-w-[16ch] font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.03em] text-ink sm:max-w-[18ch]">
          Mentorship programs that deliver.
        </h1>

        <p className="mx-auto mt-5 max-w-[38ch] text-[1.05rem] leading-7 text-muted sm:text-lg">
          Applications to certificates on one record, for the people running
          the cohort and the people inside it.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <TrackedLink
            href="/demo"
            eventName="demo_started"
            eventProperties={{ source: "hero" }}
            className="yc-btn-primary"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Explore live demo
          </TrackedLink>
          <TrackedLink
            href={APP_REGISTER_URL}
            eventName="organization_signup_clicked"
            eventProperties={{ source: "hero" }}
            className="yc-btn-secondary"
          >
            Start for free
            <ArrowUpRight className="h-3.5 w-3.5" />
          </TrackedLink>
        </div>

        <p className="mt-4 text-balance text-[13px] text-muted">
          Free Community plan · No card · Demo without signing up
        </p>

        <div className="relative mx-auto mt-14 max-w-[68rem] pb-4 sm:mt-16 lg:pb-12">
          <div
            aria-hidden
            className="absolute inset-x-8 -bottom-6 h-24 rounded-[40%] bg-[radial-gradient(ellipse_at_center,rgba(0,118,108,0.18),transparent_70%)] blur-2xl"
          />
          <div className="relative text-left">
            <ProductFrame
              desktop={{ src: "/product/screens/clan-review.webp", width: 2720, height: 1720 }}
              compact={{ src: "/product/screens/clan-review-compact.webp", width: 1448, height: 1196 }}
              alt="Pathment clan review: a mentor works through the clan one person at a time, with attendance, progress and submissions waiting for a decision."
              title="app.pathment.me · clan review"
              priority
            />
          </div>

          <div className="pointer-events-none absolute -right-6 bottom-4 hidden w-[15%] max-w-[10rem] lg:block xl:-right-24">
            <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-[#14171c] bg-[#14171c] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
              <Image
                src="/mobile/app-mentor-home.webp"
                alt="Pathment Android app mentor home"
                width={824}
                height={1784}
                unoptimized
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
