import Image from "next/image";

export function ProductFrame({
  src,
  alt,
  width,
  height,
  title,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  priority?: boolean;
}) {
  return (
    <figure className="overflow-hidden rounded-[1.15rem] border border-line bg-white shadow-[0_40px_100px_-48px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-[#111413]">
      <div className="flex items-center gap-3 border-b border-line bg-[#fafafa] px-4 py-2.5 dark:border-white/10 dark:bg-[#141716]">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="mx-auto hidden truncate rounded-md bg-white px-3 py-1 font-mono text-[11px] text-muted ring-1 ring-line sm:block dark:bg-[#0b0c0c]">
          {title}
        </span>
        <span className="w-10" aria-hidden />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className="h-auto w-full"
      />
    </figure>
  );
}
