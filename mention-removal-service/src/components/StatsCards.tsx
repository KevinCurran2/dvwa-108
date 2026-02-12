"use client";

interface Stats {
  totalMentions: number;
  activeMentions: number;
  pendingRemovals: number;
  completedRemovals: number;
}

export function StatsCards({ stats }: { stats: Stats }) {
  const cards = [
    { label: "Total Mentions", value: stats.totalMentions, color: "text-gray-900" },
    { label: "Active Mentions", value: stats.activeMentions, color: "text-red-600" },
    { label: "Pending Removals", value: stats.pendingRemovals, color: "text-yellow-600" },
    { label: "Removed", value: stats.completedRemovals, color: "text-green-600" },
  ];

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-gray-200 bg-white p-6"
        >
          <p className="text-sm text-gray-500">{card.label}</p>
          <p className={`mt-1 text-3xl font-bold ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}
