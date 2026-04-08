import { useState, useEffect } from "react";
import { format } from "date-fns";

export default function DayCell({
  day,
  startDate,
  endDate,
  isInRange,
  onClick,
  onRightClick,
  hasNote,
  holiday,
  isToday,
  isDarkMode,
  staggerDelay,
  showSparkles,
}) {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    if (showSparkles) {
      const newSparkles = Array.from({ length: 5 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);
    }
  }, [showSparkles]);

  const isStart =
    startDate && day.toDateString() === startDate.toDateString();

  const isEnd =
    endDate && day.toDateString() === endDate.toDateString();

  const getTooltip = () => {
    let tooltip = format(day, "MMMM d, yyyy");
    if (holiday) tooltip += ` - ${holiday.emoji} ${holiday.name}`;
    if (hasNote) tooltip += " 📝";
    return tooltip;
  };

  return (
    <div
      onClick={(e) => {
        onClick();
      }}
      onContextMenu={onRightClick}
      title={getTooltip()}
      className={`p-2 text-center rounded-lg cursor-pointer transition relative group
        ${isStart || isEnd ? "bg-blue-600 text-white font-bold" : ""}
        ${isInRange ? (isDarkMode ? "bg-blue-900" : "bg-blue-200") : ""}
        ${isToday ? "ring-2 ring-blue-500 ring-offset-2" : ""}
        ${isDarkMode ? "hover:bg-gray-700 text-gray-200" : "hover:bg-blue-100"} 
        hover:scale-110 elastic-hover
        ${staggerDelay > 0 ? `stagger-animate` : ""}`}
      style={{
        animationDelay: staggerDelay ? `${staggerDelay}s` : "0s",
      }}
    >
      {isToday && (
        <div className="absolute inset-0 rounded-lg bg-blue-500 opacity-20 animate-pulse"></div>
      )}
      
      {/* Sparkles for Today */}
      {showSparkles && sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            top: `${sparkle.top}%`,
            left: `${sparkle.left}%`,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}
      
      <span className="relative z-10">{format(day, "d")}</span>
      
      {/* Holiday Emoji */}
      {holiday && (
        <div className="absolute -top-1 -right-1 text-xs">
          {holiday.emoji}
        </div>
      )}
      
      {/* Note Indicator */}
      {hasNote && !holiday && (
        <div className={`absolute top-0 right-0 w-2 h-2 rounded-full badge-bounce ${
          isStart || isEnd ? "bg-white" : (isDarkMode ? "bg-green-400" : "bg-green-500")
        }`}></div>
      )}
    </div>
  );
}