type AnalyticsPanelProps = {
  totalClicks: number;
  conversions: number;
  uniqueUsers: number;
  lastLocation?: string;
};

export function AnalyticsPanel({
  totalClicks,
  conversions,
  uniqueUsers,
  lastLocation,
}: AnalyticsPanelProps) {
  const conversionRate =
    totalClicks === 0 ? 0 : Math.round((conversions / totalClicks) * 100);

  const metrics = [
    { label: "Join waitlist clicks", value: totalClicks },
    { label: "Unique visitors", value: uniqueUsers },
    { label: "Conversion rate", value: `${conversionRate}%` },
    { label: "Last location", value: lastLocation || "-" },
  ];

  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-6 text-white shadow-lg backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Waitlist analytics
          </p>
          <h3 className="text-2xl font-semibold">Validation dashboard</h3>
        </div>
        <span className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/70">
          Realtime
        </span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <p className="text-sm text-white/60">{metric.label}</p>
            <p className="text-2xl font-semibold">{metric.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
