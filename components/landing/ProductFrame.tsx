import { getImageProps } from "next/image";

interface Shot {
  src: string;
  width: number;
  height: number;
}

/** A browser window around a full product screen, with an optional phone crop. */
export function ProductFrame({
  desktop,
  compact,
  alt,
  title,
  priority = false,
}: {
  desktop: Shot;
  /** A closer crop for phones, where a whole desktop screen is unreadable. */
  compact?: Shot;
  alt: string;
  title: string;
  priority?: boolean;
}) {
  // Screens are exported at 2x already, so the optimizer is skipped.
  const shared = { alt, unoptimized: true } as const;
  const { props: image } = getImageProps({ ...shared, ...desktop });
  const phone = compact ? getImageProps({ ...shared, ...compact }).props : null;

  return (
    <figure className="overflow-hidden rounded-[1.15rem] border border-line bg-white shadow-[0_40px_100px_-48px_rgba(7,46,42,0.5)]">
      <div className="flex items-center gap-3 border-b border-line bg-soft px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-brand-950/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-950/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-950/15" />
        </div>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-1 text-[11px] text-muted ring-1 ring-line">
          {title}
        </span>
        <span className="w-10" aria-hidden />
      </div>
      <picture>
        {phone ? (
          <source
            media="(max-width: 639px)"
            srcSet={phone.src}
            width={compact?.width}
            height={compact?.height}
          />
        ) : null}
        <img
          {...image}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="block h-auto w-full"
        />
      </picture>
    </figure>
  );
}
