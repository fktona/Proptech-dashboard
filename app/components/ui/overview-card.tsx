import { ReactNode } from "react";
import { Icons } from "@/app/icons";

interface OverviewCardProps {
  icon: ReactNode;
  title: string;
  onViewAll?: () => void;
  children: ReactNode;
}

export default function OverviewCard({ icon, title, onViewAll, children }: OverviewCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7]">
      <div className="flex items-center justify-between p-4 border-b  bg-[#F9FAFB] border-[#F4F4F5]">
        <div className="flex items-center gap-2.5">
          <span className="text-blue">{icon}</span>
          <span className="text-[14px] font-semibold text-[#292929]">{title}</span>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-[12px] font-medium text-blue hover:opacity-80 transition-opacity"
        >
          View all
          <Icons.ChevronRight size={10} color="#4545FE" />
        </button>
      </div>
      <div className="flex-1 px-4 pt-5 pb-4">{children}</div>
    </div>
  );
}
