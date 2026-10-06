"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

interface CustomDatePickerProps {
  selected: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date;
  placeholderText?: string;
  disabled?: boolean;
  id?: string;
}

export default function CustomDatePicker({
  selected,
  onChange,
  minDate,
  placeholderText = "Select Date",
  disabled = false,
  id,
}: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(selected || new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update current month if selected changes from outside
  useEffect(() => {
    if (selected) {
      setCurrentMonth(selected);
    }
  }, [selected]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day);
    if (isDateDisabled(date)) return;
    onChange(date);
    setIsOpen(false);
  };

  const isDateDisabled = (date: Date) => {
    if (!minDate) return false;
    const dateToCompare = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const minToCompare = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
    return dateToCompare < minToCompare;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full pl-11 pr-4 py-3.5 text-left border rounded-2xl font-semibold transition-all shadow-sm outline-none whitespace-nowrap overflow-hidden text-ellipsis ${
          disabled
            ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
            : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:ring-4 focus:ring-brand-maroon/20 focus:border-brand-maroon"
        }`}
      >
        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
        {selected ? formatDate(selected) : <span className="text-slate-400 font-medium">{placeholderText}</span>}
      </button>

      {isOpen && !disabled && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-4">
          <div className="flex justify-between items-center mb-4">
            <button
              type="button"
              onClick={prevMonth}
              className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-bold text-slate-800">
              {monthNames[month]} {year}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {dayNames.map((day) => (
              <span key={day} className="text-xs font-semibold text-slate-400 uppercase">
                {day}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const disabled = isDateDisabled(date);
              const isSelected =
                selected &&
                selected.getDate() === day &&
                selected.getMonth() === month &&
                selected.getFullYear() === year;
              const isToday =
                new Date().getDate() === day &&
                new Date().getMonth() === month &&
                new Date().getFullYear() === year;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDateClick(day)}
                  className={`h-9 w-9 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    disabled
                      ? "text-slate-300 cursor-not-allowed"
                      : isSelected
                      ? "bg-brand-maroon text-white font-bold shadow-md"
                      : isToday
                      ? "bg-brand-maroon/10 text-brand-maroon font-bold hover:bg-brand-maroon/20"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
