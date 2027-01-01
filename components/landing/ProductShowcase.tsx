import type { CSSProperties } from "react";
import Image from "next/image";

/**
 * The four places a mentor-led program usually stalls, each next to the screen
 * that clears it. Screens are close-ups of the real app on fictional demo
 * data: no sidebar, so the part that matters is large enough to read.
 */
const bottlenecks = [
  {
    problem: "People go quiet and nobody notices.",
    answer:
      "Pathment lists who is slipping and says why: an open roadblock, work waiting on review, momentum slowing.",
    src: "/product/screens/needs-attention.webp",
    width: 1984,
    height: 1400,
    alt: "A mentor's list of 12 mentees who need attention, each with roadmap progress and the reason they were flagged.",
    wide: true,
  },
  {
    problem: "Finished work waits on a mentor.",
    answer:
      "The brief, the progress log and the decision open in one panel. Approve it or ask for changes, then move to the next.",
    src: "/product/screens/review-work.webp",
    width: 1148,
    height: 1136,
    alt: "A submission open for review, with the task brief and buttons to approve, request changes or reject.",
    wide: false,
  },
  {
    problem: "Mentees can't tell what comes next.",
    answer:
      "The roadmap marks the current step, with what to hand in, what done means and when it is due.",
    src: "/product/screens/roadmap.webp",
    width: 1300,
    height: 1200,
    alt: "A mentee's roadmap open on the current step, showing the deliverable, the definition of done and the due date.",
    wide: false,
  },
  {
    problem: "Applicants pile up in a spreadsheet.",
    answer:
      "Every applicant sits on one list with their step, score and status, and the next action is a button on the row.",
    src: "/product/screens/applicants.webp",
    width: 1984,
    height: 1040,
    alt: "A cohort's applicants with their step, status and assessment score, and a button for the next action.",
    wide: true,
  },
] as const;

export function ProductShowcase() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="scroll-mt-20 border-b border-line bg-canvas"
    >
      <div className="shell py-16 lg:py-24">
        <div className="max-w-2xl">
          <h2
            id="product-heading"
            className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-ink"
          >
            Where programs get stuck, and the screen that clears it.
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted">
            Four delays that slow a mentor-led cohort down, and what admins,
            mentors and mentees open to get past them.
          </p>
        </div>

        {/* Subgrid keeps both pictures in a row the same height: the wide one
            sets it, the narrow one fills it. */}
        <div className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-y-5">
          {bottlenecks.map((item, index) => (
            <article
              key={item.problem}
              className={`flex flex-col gap-5 lg:row-span-2 lg:grid lg:grid-rows-subgrid ${
                item.wide ? "lg:col-span-7" : "lg:col-span-5"
              } ${index > 1 ? "lg:mt-10" : ""}`}
            >
              <div
                style={{ "--shot": `${item.width} / ${item.height}` } as CSSProperties}
                className={`relative overflow-hidden rounded-[1.1rem] border border-line bg-[#f3f5f5] shadow-[0_30px_70px_-50px_rgba(7,46,42,0.55)] sm:aspect-[var(--shot)] ${
                  item.wide ? "h-80 sm:h-auto" : "aspect-[var(--shot)] lg:aspect-auto"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover object-left-top"
                />
              </div>
              <div>
                <h3 className="text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                  {item.problem}
                </h3>
                <p className="mt-2 max-w-[58ch] text-[15px] leading-7 text-muted">
                  {item.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
