import { useState, useEffect } from "react";
import { addMonths, subMonths, isSameMonth, isToday } from "date-fns";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

// Holiday data (you can extend this)
const holidays = {
  // Format: "MM-DD": { name: "Holiday Name", emoji: "🎉" }
  "01-01": { name: "New Year", emoji: "🎊" },
  "01-26": { name: "Republic Day", emoji: "🇮🇳" },
  "02-14": { name: "Valentine's Day", emoji: "❤️" },
  "03-08": { name: "Women's Day", emoji: "👩" },
  "03-29": { name: "Holi", emoji: "🎨" },
  "04-14": { name: "Ambedkar Jayanti", emoji: "📚" },
  "08-15": { name: "Independence Day", emoji: "🇮🇳" },
  "10-02": { name: "Gandhi Jayanti", emoji: "🕊️" },
  "10-31": { name: "Halloween", emoji: "🎃" },
  "11-01": { name: "Diwali", emoji: "🪔" },
  "12-25": { name: "Christmas", emoji: "🎄" },
};

// Theme presets based on hero images
const themes = {
  nature: {
    name: "Nature",
    primary: "from-blue-500 to-green-500",
    accent: "bg-green-500",
    light: "bg-green-50",
    text: "text-green-600",
    border: "border-green-200",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  ocean: {
    name: "Ocean",
    primary: "from-blue-400 to-cyan-500",
    accent: "bg-cyan-500",
    light: "bg-cyan-50",
    text: "text-cyan-600",
    border: "border-cyan-200",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0",
  },
  sunset: {
    name: "Sunset",
    primary: "from-orange-500 to-pink-500",
    accent: "bg-orange-500",
    light: "bg-orange-50",
    text: "text-orange-600",
    border: "border-orange-200",
    image: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869",
  },
  mountains: {
    name: "Mountains",
    primary: "from-purple-500 to-indigo-600",
    accent: "bg-purple-500",
    light: "bg-purple-50",
    text: "text-purple-600",
    border: "border-purple-200",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
};

export default function Calendar({ isDarkMode }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("nature");
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [direction, setDirection] = useState("right");
  const [confetti, setConfetti] = useState([]);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [envelopePos, setEnvelopePos] = useState({ x: 0, y: 0 });
  const [pageCurl, setPageCurl] = useState(false);
  const [curlDirection, setCurlDirection] = useState("right");
  const [colorWave, setColorWave] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  
  // Load notes from localStorage on mount
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("calendar-date-notes");
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error("Failed to load notes:", error);
      return {};
    }
  });

  // Save notes to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("calendar-date-notes", JSON.stringify(notes));
      
      // Trigger confetti and envelope when note is added
      if (Object.keys(notes).length > 0) {
        const latestNote = Object.values(notes).pop();
        if (latestNote && latestNote.trim()) {
          triggerConfetti();
          triggerEnvelope();
        }
      }
    } catch (error) {
      console.error("Failed to save notes:", error);
    }
  }, [notes]);

  // Confetti animation
  const triggerConfetti = () => {
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
    const newConfetti = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
      rotation: Math.random() * 360,
    }));
    setConfetti(newConfetti);
    
    setTimeout(() => setConfetti([]), 3000);
  };

  // Envelope animation
  const triggerEnvelope = () => {
    setShowEnvelope(true);
    setEnvelopePos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    setTimeout(() => setShowEnvelope(false), 1500);
  };

  // Page curl effect
  const handleMonthChange = (newMonth, dir) => {
    setDirection(dir);
    setCurlDirection(dir);
    setPageCurl(true);
    setImageLoading(true);
    setImageLoaded(false);
    
    setTimeout(() => {
      setCurrentMonth(newMonth);
      setPageCurl(false);
    }, 350);
  };

  const handleDateClick = (day, e) => {
    // Add ripple effect
    if (e) {
      const cell = e.currentTarget;
      const ripple = document.createElement('div');
      ripple.className = 'ripple-effect';
      const rect = cell.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      cell.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }

    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      const clickedTime = day.getTime();
      const startTime = startDate.getTime();
      
      if (clickedTime === startTime) {
        setStartDate(null);
        setEndDate(null);
      } else if (clickedTime < startTime) {
        setStartDate(day);
        setEndDate(null);
      } else {
        setEndDate(day);
      }
    }
  };

  const getHolidaysForMonth = (month) => {
    const monthNum = String(month.getMonth() + 1).padStart(2, "0");
    return Object.entries(holidays)
      .filter(([date]) => date.startsWith(monthNum))
      .map(([date, info]) => ({
        date: parseInt(date.split("-")[1]),
        ...info,
      }));
  };
  const handleDateRightClick = (day, e) => {
    e.preventDefault();
    const dateKey = `date_${day.getTime()}`;
    
    // Check if this date has a note
    if (notes[dateKey]) {
      if (window.confirm(`Delete note for ${day.toLocaleDateString()}?`)) {
        deleteNote(dateKey);
      }
    } else {
      // Check if it's part of a range
      const rangeKey = Object.keys(notes).find(key => {
        if (key.startsWith('range_')) {
          const [_, startStr, endStr] = key.split('_');
          const start = parseInt(startStr);
          const end = parseInt(endStr);
          const dayTime = day.getTime();
          return dayTime >= start && dayTime <= end && notes[key];
        }
        return false;
      });
      
      if (rangeKey) {
        if (window.confirm(`Delete note for this date range?`)) {
          deleteNote(rangeKey);
        }
      }
    }
  };

  const saveNote = (noteKey, noteText) => {
    setNotes(prev => ({
      ...prev,
      [noteKey]: noteText
    }));
  };

  const deleteNote = (noteKey) => {
    setNotes(prev => {
      const newNotes = { ...prev };
      delete newNotes[noteKey];
      return newNotes;
    });
  };

  const getNoteKey = () => {
    if (!startDate) return null;
    if (endDate) {
      return `range_${startDate.getTime()}_${endDate.getTime()}`;
    }
    return `date_${startDate.getTime()}`;
  };

  const theme = themes[currentTheme];
  const monthHolidays = getHolidaysForMonth(currentMonth);

  // Reset image loading state when theme or month changes
  useEffect(() => {
    setImageLoading(true);
    setImageLoaded(false);
  }, [currentTheme, currentMonth]);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageLoading(false);
  };

  return (
    <div className={`rounded-2xl shadow-xl max-w-5xl w-full overflow-hidden dark-mode-transition ${
      isDarkMode ? "bg-gray-800" : "bg-white"
    }`}>
      {/* Theme Selector */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() => setShowThemeSelector(!showThemeSelector)}
          className={`backdrop-blur p-2 rounded-lg shadow-lg hover:scale-110 transition ${
            isDarkMode ? "bg-gray-800/90" : "bg-white/90"
          }`}
          title="Change Theme"
        >
          🎨
        </button>
        {showThemeSelector && (
          <div className={`absolute top-12 right-0 rounded-lg shadow-xl p-3 grid grid-cols-2 gap-2 min-w-[160px] z-20 ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}>
            {Object.entries(themes).map(([key, t]) => (
              <button
                key={key}
                onClick={() => {
                  setCurrentTheme(key);
                  setShowThemeSelector(false);
                  
                  // Trigger color wave
                  setColorWave(true);
                  setTimeout(() => setColorWave(false), 800);
                }}
                className={`p-2 rounded text-xs font-medium transition hover:scale-105 whitespace-nowrap ${
                  currentTheme === key 
                    ? "ring-2 ring-blue-500" 
                    : isDarkMode 
                      ? "bg-gray-700 hover:bg-gray-600 text-gray-200" 
                      : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Hero Section */}
      <div className={`relative h-64 overflow-hidden ${colorWave ? "color-wave" : ""}`}>
        {/* Loading Skeleton */}
        {imageLoading && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse"></div>
        )}
        
        {/* Hero Image with Smooth Fade-in */}
        <img
          src={theme.image}
          alt={`${currentMonth.toLocaleString("default", { month: "long" })} hero image`}
          className={`w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            imageLoaded 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-105"
          }`}
          onLoad={handleImageLoad}
          onError={handleImageLoad}
        />
        
        {/* Overlay gradient for smooth appearance */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-4xl font-bold mb-1 drop-shadow-lg">
            {currentMonth.toLocaleString("default", { month: "long" })}
          </h2>
          <p className="text-lg drop-shadow-md">{currentMonth.getFullYear()}</p>
          {monthHolidays.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap">
              {monthHolidays.map((h) => (
                <span key={h.date} className="text-sm bg-black/30 backdrop-blur px-2 py-1 rounded">
                  {h.emoji} {h.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Month Controls */}
      <div className={`flex justify-between items-center p-4 border-b ${
        isDarkMode ? "border-gray-700" : "border-gray-100"
      }`}>
        <button
          onClick={() => handleMonthChange(subMonths(currentMonth, 1), "left")}
          className={`px-4 py-2 rounded-lg font-medium transition hover:scale-105 ${
            isDarkMode 
              ? "bg-gray-700 hover:bg-gray-600 text-gray-200" 
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          ← Prev
        </button>

        <button
          onClick={() => setCurrentMonth(new Date())}
          className={`px-4 py-2 ${theme.light} ${theme.text} rounded-lg font-medium transition hover:scale-105 ${
            isDarkMode ? "opacity-90" : ""
          }`}
        >
          Today
        </button>

        <button
          onClick={() => handleMonthChange(addMonths(currentMonth, 1), "right")}
          className={`px-4 py-2 rounded-lg font-medium transition hover:scale-105 ${
            isDarkMode 
              ? "bg-gray-700 hover:bg-gray-600 text-gray-200" 
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          Next →
        </button>
      </div>

      {/* Main Layout */}
      <div className={`grid md:grid-cols-2 gap-4 p-4 ${pageCurl ? (curlDirection === "right" ? "animate-page-curl-right" : "animate-page-curl-left") : ""}`}>
        <NotesPanel 
          startDate={startDate} 
          endDate={endDate}
          notes={notes}
          currentNoteKey={getNoteKey()}
          onSaveNote={saveNote}
          onDeleteNote={deleteNote}
          isDarkMode={isDarkMode}
          animatedStats={true}
        />

        <CalendarGrid
          currentMonth={currentMonth}
          startDate={startDate}
          endDate={endDate}
          onDateClick={handleDateClick}
          onDateRightClick={handleDateRightClick}
          notes={notes}
          holidays={monthHolidays}
          isFlipping={isFlipping}
          direction={direction}
          isDarkMode={isDarkMode}
          staggerAnimation={true}
        />
      </div>

      {/* Confetti Animation */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="confetti"
          style={{
            left: `${c.left}%`,
            backgroundColor: c.color,
            animationDelay: `${c.delay}s`,
            transform: `rotate(${c.rotation}deg)`,
          }}
        />
      ))}

      {/* Envelope Animation */}
      {showEnvelope && (
        <div
          className="envelope-animation"
          style={{
            left: envelopePos.x - 24,
            top: envelopePos.y - 24,
          }}
        >
          💌
        </div>
      )}
    </div>
  );
}