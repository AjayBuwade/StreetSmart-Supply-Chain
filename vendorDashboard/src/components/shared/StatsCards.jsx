/**
 * Generic 4-stat summary row used by both portal dashboards. Each page
 * builds its own `cards` array (icon/label/value/sublabel/accent) from its
 * own stats — this component only knows how to lay them out.
 */
function StatCard({ icon: Icon, label, value, sublabel, accent }) {
  return (
    <div className="panel flex items-start gap-4 p-4">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px]"
        style={{ backgroundColor: accent.bg }}
      >
        <Icon size={19} style={{ color: accent.fg }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-ink-muted">{label}</p>
        <p className="tnum mt-0.5 text-2xl font-semibold text-ink">{value}</p>
        {sublabel && <p className="mt-0.5 text-xs text-ink-muted">{sublabel}</p>}
      </div>
    </div>
  );
}

function StatsCards({ cards }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}

export default StatsCards;
