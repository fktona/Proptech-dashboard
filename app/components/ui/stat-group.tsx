interface Stat {
  label: string;
  value: string;
}

interface StatGroupProps {
  stats: Stat[];
}

export default function StatGroup({ stats }: StatGroupProps) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-2">
          <span className="text-[14px] font-normal text-[#525252]">{stat.label}</span>
          <span className="text-[26px] font-bold text-text-black leading-none">{stat.value}</span>
        </div>
      ))}
    </div>
  );
}
