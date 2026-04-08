import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  isToday,
} from "date-fns";
import DayCell from "./DayCell";

export default function CalendarGrid({
  currentMonth,
  startDate,
  endDate,
  onDateClick,
  onDateRightClick,
  notes,
  holidays,
  isFlipping,
  direction,
  isDarkMode,
  staggerAnimation,
}) {
  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);

  const days = eachDayOfInterval({ start, end });
  const emptyDays = Array.from({ length: getDay(start) });

  const isInRange = (day) =>
    startDate && endDate && day >= startDate && day <= endDate;

  const hasNoteForDate = (day) => {
    const dateKey = `date_${day.getTime()}`;
    
    // Check if this exact date has a note
    if (notes[dateKey]) return true;
    
    // Check if this date is a start or end of any range with notes
    return Object.keys(notes).some(key => {
      if (key.startsWith('range_') && notes[key]) {
        const [_, startStr, endStr] = key.split('_');
        const start = parseInt(startStr);
        const end = parseInt(endStr);
        const dayTime = day.getTime();
        // Only show indicator for start or end date of range, not middle dates
        return dayTime === start || dayTime === end;
      }
      return false;
    });
  };

  const getHolidayForDate = (day) => {
    return holidays.find(h => h.date === day.getDate());
  };

  const flipAnimation = isFlipping
    ? direction === "right"
      ? "animate-flip-right"
      : "animate-flip-left"
    : "";

  return (
    <div className={`${flipAnimation}`}>
      {/* Week Labels */}
      <div className={`grid grid-cols-7 text-center font-semibold mb-2 ${
        isDarkMode ? "text-gray-400" : "text-gray-600"
      }`}>
        {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
          <div key={d} className="py-2">{d}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-2">
        {emptyDays.map((_, i) => (
          <div key={i}></div>
        ))}

        {days.map((day, index) => {
          const holiday = getHolidayForDate(day);
          const isTodayDate = isToday(day);
          
          return (
            <DayCell
              key={day}
              day={day}
              startDate={startDate}
              endDate={endDate}
              isInRange={isInRange(day)}
              hasNote={hasNoteForDate(day)}
              holiday={holiday}
              isToday={isTodayDate}
              onClick={() => onDateClick(day)}
              onRightClick={(e) => onDateRightClick(day, e)}
              isDarkMode={isDarkMode}
              staggerDelay={staggerAnimation ? index * 0.03 : 0}
              showSparkles={isTodayDate}
            />
          );
        })}
      </div>
    </div>
  );
}