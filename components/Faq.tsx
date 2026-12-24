/** Questions that open one at a time. Answers stay in the HTML for search engines. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-[#262626]">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className="group border-b border-[#262626]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-white [&::-webkit-details-marker]:hidden">
            <h3>{item.q}</h3>
            <span aria-hidden className="relative h-4 w-4 shrink-0 text-[#a1a1a1]">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-base leading-relaxed text-[#a1a1a1]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
