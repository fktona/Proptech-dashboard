import React from "react";
import { cn } from "@/lib/cn";

export default function Tab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className={cn(
        "text-[14px] font-normal px-5 py-[7px] rounded-lg text-deep-gray",
        active && "bg-[#f5f5f5] font-bold"
      )}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
