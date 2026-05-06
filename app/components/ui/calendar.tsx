"use client";

import { Icons } from "@/app/icons";
import { useState } from "react";

const DAYS = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface CalendarProps {
  onClose?: () => void;
  selectedDate?: Date;
  onSelect?: (date: Date) => void;
}

export default function Calendar({ onClose, selectedDate, onSelect }: CalendarProps) {
  const today = new Date();
  const [current, setCurrent] = useState(
    selectedDate ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
                 : new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [picked, setPicked] = useState<Date | null>(selectedDate ?? null);

  const year = current.getFullYear();
  const month = current.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7;

  const cells: { date: Date; current: boolean }[] = [];
  for (let i = 0; i < totalCells; i++) {
    if (i < firstDayOfMonth) {
      cells.push({
        date: new Date(year, month - 1, daysInPrevMonth - firstDayOfMonth + i + 1),
        current: false,
      });
    } else if (i < firstDayOfMonth + daysInMonth) {
      cells.push({ date: new Date(year, month, i - firstDayOfMonth + 1), current: true });
    } else {
      cells.push({ date: new Date(year, month + 1, i - firstDayOfMonth - daysInMonth + 1), current: false });
    }
  }

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1));

  const isToday = (d: Date) =>
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();

  const isPicked = (d: Date) =>
    picked &&
    d.getDate() === picked.getDate() &&
    d.getMonth() === picked.getMonth() &&
    d.getFullYear() === picked.getFullYear();

  const handleSelect = (d: Date) => {
    setPicked(d);
    onSelect?.(d);
  };

  const weeks: { date: Date; current: boolean }[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="w-[400px] overflow-hidden pb-[51px] font-inter!  border border-[#242424] bg-[#05070A] select-none shadow-2xl">
      <div className="flex items-center justify-between bg-[#171717] px-4 py-3.5">
        <div className="flex items-center justify-center gap-2">  
        <button onClick={onClose} className="text-white hover:opacity-70 transition-opacity">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2 className="text-[16px] leading-none font-bold text-white">Calendar</h2>
        </div>
        <button onClick={onClose} className="text-white hover:opacity-70 transition-opacity">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="w-full h-full px-[25px]">
      <div className="flex items-center justify-center gap-[29px] px-6 py-4">
        <button onClick={prevMonth} className="text-white hover:opacity-70 transition-opacity p-1">
         <Icons.FilledRight size={24} color="#98A2B3" className="rotate-180" />
        </button>
        <span className="text-[16px] font-bold leading-none text-white">
          {MONTHS[month]} {year}
        </span>
        <button onClick={nextMonth} className="text-white hover:opacity-70 transition-opacity p-1">
          <Icons.FilledRight size={24} color="#98A2B3" />
        </button>
      </div>

      <div className="grid grid-cols-7 border-l border-t border-[#242424]">
        {DAYS.map((d) => (
          <div
            key={d}
            className="h-7 border-r border-b border-[#242424] px-1.5 pt-1 text-[7.5px] font-medium text-[#969696]"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="border-l border-[#242424]">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7">
            {week.map(({ date, current: isCurrent }, di) => {
              const today_ = isToday(date);
              const picked_ = isPicked(date);
              const isFirstDayOfMonth = date.getDate() === 1;
              const label = isFirstDayOfMonth
                ? `${MONTHS[date.getMonth()].slice(0, 3).toUpperCase()} ${date.getDate()}`
                : String(date.getDate());

              return (
                <button
                  key={di}
                  onClick={() => handleSelect(date)}
                  className={[
                    "flex h-[91px] items-start justify-start border-r border-b border-[#242424] px-2 pt-2 text-left text-[10px] font-medium transition-colors",
                    isCurrent ? "text-[#969696] hover:bg-white/3" : "text-[#BBBBBB]/60 hover:bg-white/2",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "inline-flex items-center justify-center rounded-full  py-0.5 leading-none",
                      picked_
                        ? "bg-[#4545FE] text-white px-2"
                        : today_
                        ? "bg-white/10 text-white px-2"
                        : "",
                    ].join(" ")}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
