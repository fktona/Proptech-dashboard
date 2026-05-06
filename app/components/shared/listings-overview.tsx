import OverviewCard from "@/app/components/ui/overview-card";
import StatGroup from "@/app/components/ui/stat-group";
import { Icons } from "@/app/icons";

interface ListingsOverviewProps {
  total?: string;
  active?: string;
  archived?: string;
  onViewAll?: () => void;
}

export default function ListingsOverview({
  total = "1.8k",
  active = "80",
  archived = "1k",
  onViewAll,
}: ListingsOverviewProps) {
  return (
    <OverviewCard
      icon={<Icons.HomeOutline size={24} color="#4545FE" />}
      title="Listings Overview"
      onViewAll={onViewAll}
    >
      <StatGroup
        stats={[
          { label: "Total",    value: total    },
          { label: "Active",   value: active   },
          { label: "Archived", value: archived },
        ]}
      />
    </OverviewCard>
  );
}
