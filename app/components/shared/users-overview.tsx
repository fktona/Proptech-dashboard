import OverviewCard from "@/app/components/ui/overview-card";
import StatGroup from "@/app/components/ui/stat-group";
import { Icons } from "@/app/icons";

interface UsersOverviewProps {
  total?: string;
  riders?: string;
  subscribers?: string;
  onViewAll?: () => void;
}

export default function UsersOverview({
  total = "20.7k",
  riders = "8.5k",
  subscribers = "7.5k",
  onViewAll,
}: UsersOverviewProps) {
  return (
    <OverviewCard
      icon={<Icons.User size={24} color="#4545FE" />}
      title="Users Overview"
      onViewAll={onViewAll}
    >
      <StatGroup
        stats={[
          { label: "Total",       value: total       },
          { label: "Riders",      value: riders      },
          { label: "Subscribers", value: subscribers },
        ]}
      />
    </OverviewCard>
  );
}
