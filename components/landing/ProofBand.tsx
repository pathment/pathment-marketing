import Image from "next/image";
import { CountUp } from "./CountUp";
import { proof } from "./site-content";

/**
 * Early social proof, Conduit/Context pattern: real numbers under the fold,
 * before feature storytelling.
 */
export function ProofBand() {
  if (!proof.showMetrics || proof.metrics.length === 0) return null;

  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="scroll-mt-20 border-b border-line bg-canvas"
    >
      <div className="shell py-14 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
              Proof
            </p>
            <h2
              id="proof-heading"
              className="mt-3 flex items-center gap-3 font-serif text-[clamp(1.7rem,3vw,2.2rem)] tracking-[-0.025em] text-ink"
            >
              <Image
                src="/brand/dev-weekends.png"
                alt=""
                width={56}
                height={56}
                className="h-10 w-10 rounded-full"
              />
              {proof.featured.name}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-6 text-muted">
              A real fellowship on Pathment. Pathment is standalone, built for
              any mentor-led cohort, not just this one.
            </p>
          </div>
          <p className="text-[12px] text-muted">{proof.asOf}</p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1rem] border border-line bg-line md:grid-cols-4">
          {proof.metrics.map((metric) => (
            <div key={metric.label} className="bg-surface px-5 py-6 sm:px-6" title={metric.note}>
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <span className="numeric block text-[2.15rem] font-semibold tracking-[-0.04em] text-ink">
                  <CountUp value={metric.value} />
                </span>
                <span className="mt-2 block text-[13px] leading-5 text-muted">
                  {metric.label}
                </span>
              </dd>
            </div>
          ))}
          <div className="bg-surface px-5 py-6 sm:px-6">
            <dt className="sr-only">Certificates issued</dt>
            <dd>
              <span className="numeric block text-[2.15rem] font-semibold tracking-[-0.04em] text-ink">
                519
              </span>
              <span className="mt-2 block text-[13px] leading-5 text-muted">
                certificates issued
              </span>
            </dd>
          </div>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted">
          {proof.detail.slice(0, 4).map((item) => (
            <li key={item} className="numeric">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
