export function TechTags({ items }: { items: string[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-lg border border-rule bg-paper-2 px-3 py-1.5 font-home-mono text-[13px] text-ink"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
