import site from '@/content/site.json';

export function Hours() {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="gold-line" />
        <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Hours</span>
      </div>
      <ul className="mt-6 border-t border-graphite">
        {site.hours.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between border-b border-graphite py-5"
          >
            <span className="text-base text-ivory/90">{row.label}</span>
            <span className="impact text-sm text-gold tab-nums">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
