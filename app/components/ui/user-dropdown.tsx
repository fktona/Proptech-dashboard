"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface UserDropdownProps {
  name?: string;
  email?: string;
  initial?: string;
  onLogout?: () => void;
}

const MENU_ITEMS = [
  {
    label: "Teams",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M17 20c0-1.657-2.239-3-5-3s-5 1.343-5 3" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="8" r="3" stroke="#141414" strokeWidth="1.5" />
        <path d="M23 20c0-1.657-1.79-3-4-3" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="19" cy="7" r="2.5" stroke="#141414" strokeWidth="1.5" />
        <path d="M1 20c0-1.657 1.79-3 4-3" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="5" cy="7" r="2.5" stroke="#141414" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Snagging",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="#141414" strokeWidth="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="#141414" strokeWidth="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="#141414" strokeWidth="1.5" />
        <path d="M13 17h8M17 13v8" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Feedback",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 10h8M8 14h5" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Geo-Bucket",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#141414" strokeWidth="1.5" />
        <path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18M3 12h18" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Change password",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="#141414" strokeWidth="1.5" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill="#141414" />
      </svg>
    ),
  },
];

export default function UserDropdown({ name = "Dylan Frank", email = "dylan96@mail.com", initial = "D", onLogout }: UserDropdownProps) {
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) { setEntered(false); return; }
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setEntered(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [open]);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <div
        className={cn(
          "rounded-full p-1",
          interacted && (hovered
            ? "animate-[avatarBgHover_360ms_ease-out_forwards]"
            : "animate-[avatarBgHoverOut_360ms_ease-out_forwards]")
        )}
        onMouseEnter={() => { setInteracted(true); setHovered(true); }}
        onMouseLeave={() => { setInteracted(true); setHovered(false); }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex aspect-square w-10 items-center justify-center rounded-full bg-white text-[23px] leading-[130%] font-medium text-sec-green cursor-pointer"
        >
          {initial}
        </button>
        {hovered && !open && (
          <div className="absolute top-[calc(100%+8px)] right-0 z-50 pointer-events-none min-w-[200px] rounded-xl bg-white px-4 py-3 shadow-lg">
            <p className="text-[14px] font-bold text-[#141414] leading-snug">{name}</p>
            <p className="text-[13px] font-normal text-[#525252] leading-snug">{email}</p>
          </div>
        )}
      </div>

      {open && (
        <div
          className={cn(
            "absolute right-0 top-[calc(100%+12px)] z-50 w-[260px] rounded-2xl bg-white shadow-xl origin-top-right transition-[opacity,transform] duration-200 ease-out",
            entered ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          )}
        >
          <div className="flex items-center gap-3 px-4 py-4 border-b border-[#F0F0F0]">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sec-green text-white text-[18px] font-semibold">
              {initial}
            </span>
            <div className="flex flex-col min-w-0">
              <p className="text-[14px] font-bold text-[#141414] leading-snug truncate">{name}</p>
              <p className="text-[12px] text-[#525252] leading-snug truncate">{email}</p>
            </div>
          </div>
          <div className="py-1">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className="flex w-full items-center gap-3 px-4 py-3 text-[14px] font-medium text-[#141414] hover:bg-[#F5F5F5] transition-colors"
              >
                <span className="shrink-0">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="border-t border-[#F0F0F0] py-1">
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-3 px-4 py-3 text-[14px] font-medium text-[#F04438] hover:bg-[#FFF5F5] transition-colors"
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
      )}
    </div>
  );
}
