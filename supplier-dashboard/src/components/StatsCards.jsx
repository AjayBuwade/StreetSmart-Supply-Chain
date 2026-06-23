import { Package, ClipboardCheck, Clock, IndianRupee } from "lucide-react";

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

function StatsCards({ stats }) {
  const cards = [
    {
      icon: Package,
      label: "Total Products",
      value: stats.totalProducts,
      sublabel: `${stats.lowStockCount} running low on stock`,
      accent: { bg: "rgb(225,238,222)", fg: "rgb(74,124,89)" },
    },
    {
      icon: ClipboardCheck,
      label: "Active Orders",
      value: stats.activeOrders,
      sublabel: "Accepted through delivery",
      accent: { bg: "rgb(222,230,242)", fg: "rgb(76,99,133)" },
    },
    {
      icon: Clock,
      label: "Pending Orders",
      value: stats.pendingOrders,
      sublabel: "Awaiting your response",
      accent: { bg: "rgb(250,238,219)", fg: "rgb(176,132,56)" },
    },
    {
      icon: IndianRupee,
      label: "Today's Revenue",
      value: `₹${stats.todaysRevenue.toLocaleString("en-IN")}`,
      sublabel: "Across all accepted orders",
      accent: { bg: "rgb(233,225,240)", fg: "rgb(120,98,140)" },
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}

export default StatsCards;
