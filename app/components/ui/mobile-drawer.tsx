"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icons } from "@/app/icons";
import { SUB_NAV_ITEMS } from "@/data/dummy";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenBudget: () => void;
  onOpenCalendar: () => void;
  activeNavIndex: number;
  onNavSelect: (i: number) => void;
}

const NAV_TOOLS = [
  { label: "Budgeting",      icon: (c: string) => <Icons.CalculatorIcon color={c} size={22} /> },
  { label: "Calendar",       icon: (c: string) => <Icons.CalendarAlt    color={c} size={22} /> },
  { label: "Activity",       icon: (c: string) => <Icons.ActivityLog    color={c} size={22} /> },
  { label: "Payout Center",  icon: (c: string) => <Icons.Wallet         color={c} size={22} /> },
  { label: "Marketplace",    icon: (c: string) => <Icons.Marketplace    color={c} size={22} /> },
];

export default function MobileDrawer({ open, onClose, onOpenBudget, onOpenCalendar, activeNavIndex, onNavSelect }: MobileDrawerProps) {
  const [entered, setEntered] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) { setEntered(false); return; }
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setEntered(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] lg:hidden">
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-black/50 transition-opacity duration-300",
          entered ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        className={cn(
          "absolute right-0 top-0 h-full w-[300px] bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-out",
          entered ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-sec-green px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[20px] font-semibold text-sec-green">
              D
            </span>
            <div>
              <p className="text-[14px] font-bold text-white leading-snug">Dylan Frank</p>
              <p className="text-[12px] text-white/70 leading-snug">dylanfran96@gmail.com</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex size-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <Icons.Cancel color="white" size={16} />
          </button>
        </div>

        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Sub-nav items */}
          <div className="px-3 pt-4 pb-2">
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-[#A0A0A0]">Navigation</p>
            {SUB_NAV_ITEMS.map((item, i) => {
              const isActive = i === activeNavIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => { onNavSelect(i); onClose(); }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold transition-colors",
                    isActive ? "bg-deep-green/10 text-deep-green" : "text-[#3D3D3D] hover:bg-[#F5F5F5]"
                  )}
                >
                  <span className="shrink-0">{item.icon(isActive)}</span>
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="mx-5 border-t border-[#F0F0F0]" />

          {/* Nav tools */}
          <div className="px-3 pt-4 pb-2">
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-[#A0A0A0]">Tools</p>
            {NAV_TOOLS.map((tool) => (
              <button
                key={tool.label}
                type="button"
                onClick={() => {
                  if (tool.label === "Budgeting") { onOpenBudget(); onClose(); }
                  else if (tool.label === "Calendar") { onOpenCalendar(); onClose(); }
                  else onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold text-[#3D3D3D] hover:bg-[#F5F5F5] transition-colors"
              >
                <span className="shrink-0">{tool.icon("#3D3D3D")}</span>
                {tool.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="mx-5 border-t border-[#F0F0F0]" />

          {/* Account items */}
          <div className="px-3 pt-4 pb-2">
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-[#A0A0A0]">Account</p>
            {[
              { label: "Teams", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M17 20c0-1.657-2.239-3-5-3s-5 1.343-5 3" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="8" r="3" stroke="#3D3D3D" strokeWidth="1.5" /><path d="M23 20c0-1.657-1.79-3-4-3" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /><circle cx="19" cy="7" r="2.5" stroke="#3D3D3D" strokeWidth="1.5" /><path d="M1 20c0-1.657 1.79-3 4-3" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /><circle cx="5" cy="7" r="2.5" stroke="#3D3D3D" strokeWidth="1.5" /></svg> },
              { label: "Snagging", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="1.5" stroke="#3D3D3D" strokeWidth="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" stroke="#3D3D3D" strokeWidth="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" stroke="#3D3D3D" strokeWidth="1.5" /><path d="M13 17h8M17 13v8" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /></svg> },
              { label: "Feedback", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M8 10h8M8 14h5" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /></svg> },
              { label: "Geo-Bucket", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#3D3D3D" strokeWidth="1.5" /><path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18M3 12h18" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /></svg> },
              { label: "Change password", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke="#3D3D3D" strokeWidth="1.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="16" r="1.5" fill="#3D3D3D" /></svg> },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onClose}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold text-[#3D3D3D] hover:bg-[#F5F5F5] transition-colors"
              >
                <span className="shrink-0">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="border-t border-[#F0F0F0] px-3 py-3">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold text-[#F04438] hover:bg-[#FFF5F5] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 17l5-5-5-5" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 12H9" stroke="#F04438" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
