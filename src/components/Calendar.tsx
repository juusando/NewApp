import { useState } from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

interface CalendarProps {
  value: string;
  onChange: (val: string) => void;
}

export default function Calendar({ value, onChange }: CalendarProps) {
  // Helper to format YYYY-MM-DD
  const toIso = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
  };

  // Initialize view based on value or today
  const [viewDate, setViewDate] = useState(() => {
    if (value) {
      // Fix for timezone offset if needed, but assuming value is YYYY-MM-DD local
      // Actually new Date('2025-06-13') is UTC. new Date('2025-06-13T00:00') is local.
      // Best to treat input as YYYY-MM-DD and construct local date.
      const [y, m] = value.split('-').map(Number);
      return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const firstDayOfMonth = (y: number, m: number) => {
    const d = new Date(y, m, 1).getDay();
    // 0 = Sun, 1 = Mon ...
    // If we want Mon start: Mon(1)->0, Tue(2)->1, ..., Sun(0)->6
    return (d + 6) % 7;
  };

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const prevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };
  const nextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (d: number) => {
    const newDate = new Date(year, month, d);
    onChange(toIso(newDate));
  };

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const totalDays = daysInMonth(year, month);
  const startPad = firstDayOfMonth(year, month);

  // Generate grid
  const days = [];
  for (let i = 0; i < startPad; i++) days.push(null);
  for (let i = 1; i <= totalDays; i++) days.push(i);

  // Fill up to 6 rows (42 cells)
  const remaining = 42 - days.length;
  for (let i = 0; i < remaining; i++) days.push(null);

  const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  return (
    <div className="calendar-z">
      <div className="cal-header">
        <button onClick={prevMonth} className="cal-nav">
          <SvgIcn Name="left_arrow" />
        </button>
        <div className="cal-title">
          {monthNames[month]} {year}
        </div>
        <button onClick={nextMonth} className="cal-nav">
          <SvgIcn Name="right_arrow" />
        </button>
      </div>
      <div className="cal-grid">
        {weekdays.map((day) => (
          <div key={day} className="cal-cell weekday">
            {day}
          </div>
        ))}
        {days.map((d, i) => {
          if (d === null) return <div key={`empty-${i}`} className="cal-cell empty" />;

          const cellDateIso = toIso(new Date(year, month, d));
          const isSelected = value === cellDateIso;
          const todayIso = toIso(new Date());
          const isToday = cellDateIso === todayIso;
          const isPast = cellDateIso < todayIso;

          return (
            <button
              key={i}
              className={`cal-cell day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${isPast ? 'past' : ''}`}
              onClick={() => !isPast && handleDayClick(d)}
              disabled={isPast}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}
