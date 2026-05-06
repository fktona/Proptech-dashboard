"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  className?: string;
}

export default function Tooltip({ content, children, className }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setVisible(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div
      ref={ref}
      className={cn("relative cursor-pointer inline-flex items-center justify-center", className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-50 pointer-events-none">
          <div className="relative bg-[#141414] text-white text-[13px] font-semibold px-3.5 py-2 rounded-lg whitespace-nowrap shadow-lg">
            {/* caret pointing up */}
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-[#141414]" />
            {content}
          </div>
        </div>
      )}
    </div>
  );
}
