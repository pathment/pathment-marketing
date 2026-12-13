import type { ReactNode } from "react";
import {
  MentorCockpitMock,
  MenteeWeekMock,
  ReviewQueueMock,
} from "./ProductMocks";

const cards: Array<{
  title: string;
  body: string;
  mock: ReactNode;
  wide?: boolean;
}> = [
  {
    title: "Mentor cockpit",
    body: "Who is waiting, who needs attention, and what to review next.",
    mock: <MentorCockpitMock />,
    wide: true,
  },
  {
    title: "Mentee this week",
    body: "Ready work, mentor queue, and one clear next task.",
    mock: <MenteeWeekMock />,
  },
  {
    title: "Review queue",
    body: "Oldest wait first — approve or request changes on the work.",
    mock: <ReviewQueueMock />,
  },
];

/**
 * Product proof built in code with demo personas (Aisha, Maya, Priya…) —
 * crisp at any size, atmospheric stage backgrounds, no blurry captures.
 */
export function ProductShowcase() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="scroll-mt-20 border-b border-line bg-white"
    >
      <div className="shell py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
            Product
          </p>
          <h2
            id="product-heading"
            className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-ink"
          >
            The same workspace mentors and mentees open every week.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-muted">
            Previews use Pathment demo data — not a live login. Explore the full
            walkthrough anytime.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className={card.wide ? "md:col-span-2" : undefined}
            >
              <div className={card.wide ? "mx-auto max-w-3xl text-center" : undefined}>
                <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-1 text-[14px] leading-6 text-muted">{card.body}</p>
              </div>
              <div className={`mt-4 ${card.wide ? "mx-auto max-w-3xl" : ""}`}>
                {card.mock}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
