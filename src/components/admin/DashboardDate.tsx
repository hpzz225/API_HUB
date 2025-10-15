"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";
import { CalendarIcon } from "lucide-react";
import { format, subMonths } from "date-fns";
import { Button } from "@/components/ui/button";

interface DateRange {
  from: Date;
  to: Date;
}

interface SimpleDateRangeProps {
  date: DateRange;
  onDateChange: (date: DateRange) => void;
  className?: string;
}

export function SimpleDateRange({
  date,
  onDateChange,
  className,
}: SimpleDateRangeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Format dates for input fields
  const fromDateStr = format(date.from, "yyyy-MM-dd");
  const toDateStr = format(date.to, "yyyy-MM-dd");

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Predefined date ranges
  const setLastWeek = () => {
    const to = new Date();
    const from = new Date();
    from.setDate(from.getDate() - 7);
    onDateChange({ from, to });
  };

  const setLastMonth = () => {
    const to = new Date();
    const from = subMonths(new Date(), 1);
    onDateChange({ from, to });
  };

  const setLastThreeMonths = () => {
    const to = new Date();
    const from = subMonths(new Date(), 3);
    onDateChange({ from, to });
  };

  const handleFromDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const newFrom = new Date(e.target.value);
      onDateChange({ from: newFrom, to: date.to });
    }
  };

  const handleToDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const newTo = new Date(e.target.value);
      onDateChange({ from: date.from, to: newTo });
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <Button
        variant="outline"
        className="w-[300px] justify-start text-left font-normal"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {format(date.from, "MMM dd, yyyy")} - {format(date.to, "MMM dd, yyyy")}
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 w-[300px] rounded-md border bg-background p-4 shadow-md">
          <div className="space-y-4">
            <div className="grid gap-2">
              <label htmlFor="from-date" className="text-sm font-medium">
                From Date
              </label>
              <input
                id="from-date"
                type="date"
                value={fromDateStr}
                onChange={handleFromDateChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="to-date" className="text-sm font-medium">
                To Date
              </label>
              <input
                id="to-date"
                type="date"
                value={toDateStr}
                onChange={handleToDateChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={setLastWeek}>
                Last Week
              </Button>
              <Button variant="outline" size="sm" onClick={setLastMonth}>
                Last Month
              </Button>
              <Button variant="outline" size="sm" onClick={setLastThreeMonths}>
                Last 3 Months
              </Button>
            </div>

            <div className="flex justify-end">
              <Button size="sm" onClick={() => setIsOpen(false)}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
