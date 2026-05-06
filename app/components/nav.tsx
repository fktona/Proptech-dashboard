"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icons } from "../icons";
import CreateBudgetModal from "./shared/create-budget-modal";
import Calendar from "./ui/calendar";
import Tooltip from "./ui/tooltip";
import UserDropdown from "./ui/user-dropdown";
import MobileDrawer from "./ui/mobile-drawer";

export default function Nav() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarEntered, setCalendarEntered] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const calendarWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        calendarWrapperRef.current &&
        !calendarWrapperRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    };
    if (showCalendar) document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showCalendar]);

  useEffect(() => {
    if (!showCalendar) { setCalendarEntered(false); return; }
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => { raf2 = requestAnimationFrame(() => setCalendarEntered(true)); });
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); };
  }, [showCalendar]);

  useEffect(() => {
    if (!showBudgetModal) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setShowBudgetModal(false); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [showBudgetModal]);

  return (
    <>
    <nav className="flex items-center justify-between bg-sec-green lg:px-[78px] lg:py-[27.99px] md:px-10 md:py-5 px-5 py-4">
      <Icons.LogoFull width={200} height={26} />

      {/* Desktop icons — hidden below lg */}
      <div className="hidden lg:flex items-center gap-6">
        <Tooltip content="Budgeting">
          <button
            type="button"
            aria-label="Open budgeting"
            onClick={() => setShowBudgetModal(true)}
            className="m-0 inline-flex size-9 cursor-pointer items-center justify-center border-0 bg-transparent p-0 leading-none text-inherit transition-opacity hover:opacity-80"
          >
            <Icons.CalculatorIcon className="block shrink-0" />
          </button>
        </Tooltip>
        <div ref={calendarWrapperRef} className="relative inline-flex items-center justify-center">
          <Tooltip content="Calendar">
            <button
              type="button"
              aria-label="Open calendar"
              onClick={() => setShowCalendar((prev) => !prev)}
              className="m-0 inline-flex size-9 cursor-pointer items-center justify-center border-0 bg-transparent p-0 leading-none text-inherit transition-opacity hover:opacity-80"
            >
              <Icons.CalendarAlt className="block shrink-0" />
            </button>
          </Tooltip>
          {showCalendar && (
            <div
              className={cn(
                "absolute right-0 top-[calc(100%+14px)] z-50 origin-top-right transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
                calendarEntered
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-[0.97] opacity-0",
              )}
            >
              <Calendar
                selectedDate={selectedDate}
                onSelect={(date) => setSelectedDate(date)}
                onClose={() => setShowCalendar(false)}
              />
            </div>
          )}
        </div>
        <Tooltip content="Search Activity">
          <button
            type="button"
            aria-label="Search Activity"
            className="m-0 inline-flex size-9 cursor-pointer items-center justify-center border-0 bg-transparent p-0 leading-none text-inherit transition-transform duration-200 ease-out hover:translate-y-0.5 hover:translate-x-0.5"
          >
            <Icons.ActivityLog className="block shrink-0" />
          </button>
        </Tooltip>
        <Tooltip content="Payout Center"><Icons.Wallet /></Tooltip>
        <Tooltip content="Marketplace"><Icons.Marketplace /></Tooltip>
        <UserDropdown name="Dylan Frank" email="dylan96@mail.com" initial="D" />
      </div>

      {/* Hamburger — visible below lg */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setShowDrawer(true)}
        className="lg:hidden flex flex-col items-center justify-center gap-[5px] p-2"
      >
        <span className="block h-[2px] w-6 rounded-full bg-white" />
        <span className="block h-[2px] w-6 rounded-full bg-white" />
        <span className="block h-[2px] w-4 rounded-full bg-white self-start" />
      </button>
    </nav>

    <MobileDrawer
      open={showDrawer}
      onClose={() => setShowDrawer(false)}
      onOpenBudget={() => setShowBudgetModal(true)}
      onOpenCalendar={() => setShowCalendar(true)}
      activeNavIndex={activeNavIndex}
      onNavSelect={setActiveNavIndex}
    />

    {/* Mobile calendar overlay */}
    {showCalendar && (
      <div
        className="fixed inset-0 z-[200] lg:hidden flex items-start justify-center pt-20 bg-black/40 px-4"
        onClick={() => setShowCalendar(false)}
      >
        <div onClick={(e) => e.stopPropagation()}>
          <Calendar
            selectedDate={selectedDate}
            onSelect={(date) => { setSelectedDate(date); setShowCalendar(false); }}
            onClose={() => setShowCalendar(false)}
          />
        </div>
      </div>
    )}

    {showBudgetModal && (
      <div
        role="presentation"
        className="fixed inset-0 z-[150] flex items-center justify-center bg-black/45 p-4"
        onClick={() => setShowBudgetModal(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-budget-modal-title"
          className="max-h-[90dvh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 id="create-budget-modal-title" className="sr-only">Create budget</h2>
          <CreateBudgetModal
            onClose={() => setShowBudgetModal(false)}
            onCreate={() => setShowBudgetModal(false)}
          />
        </div>
      </div>
    )}
    </>
  );
}
