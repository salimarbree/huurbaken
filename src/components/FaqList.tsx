type Item = { q: string; a: string };

type Props = {
  items: Item[];
  className?: string;
};

export default function FaqList({ items, className = "" }: Props) {
  return (
    <div className={`divide-y divide-line border-y border-line ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
            <span className="font-display text-[1.05rem] font-medium leading-snug text-ink sm:text-lg">
              {item.q}
            </span>
            <span
              aria-hidden="true"
              className="relative mt-1.5 h-4 w-4 shrink-0 text-clay"
            >
              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="mt-3 max-w-3xl pr-8 text-[0.95rem] leading-relaxed text-forest/75">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
