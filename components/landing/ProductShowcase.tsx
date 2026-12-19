import { ProductFrame } from "./ProductFrame";

const cards = [
  {
    title: "Mentor cockpit",
    body: "Who is waiting, who needs attention, and what to review next.",
    src: "/product/mentor-dashboard.png",
    width: 1424,
    height: 900,
    alt: "Pathment mentor cockpit with cohort stats, review queue and next check-ins.",
    caption: "app.pathment.me · mentor cockpit",
    wide: true,
  },
  {
    title: "Mentee this week",
    body: "Ready work, mentor queue, and one clear next task.",
    src: "/product/mentee-dashboard.png",
    width: 1424,
    height: 900,
    alt: "Pathment mentee week view with the next task, progress and support.",
    caption: "app.pathment.me · this week",
  },
  {
    title: "Clan review",
    body: "Move through the clan, capture follow-ups, and leave with a plan.",
    src: "/product/gallery/mentor-clan-review.png",
    width: 1440,
    height: 1100,
    alt: "Pathment clan review showing mentee progress, attendance and work waiting for review.",
    caption: "app.pathment.me · clan review",
  },
] as const;

/**
 * Real Pathment screenshots from the demo workspace (Aisha, Maya, Priya).
 */
export function ProductShowcase() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="scroll-mt-20 border-b border-line bg-canvas"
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
            Screenshots from the Pathment demo workspace. Explore the full
            walkthrough anytime.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className={"wide" in card && card.wide ? "md:col-span-2" : undefined}
            >
              <div className={"wide" in card && card.wide ? "mx-auto max-w-4xl text-center" : undefined}>
                <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-1 text-[14px] leading-6 text-muted">{card.body}</p>
              </div>
              <div className={`mt-4 ${"wide" in card && card.wide ? "mx-auto max-w-4xl" : ""}`}>
                <ProductFrame
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  title={card.caption}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
