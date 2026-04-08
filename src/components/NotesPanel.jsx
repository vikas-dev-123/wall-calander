import { useEffect, useState } from "react";

export default function NotesPanel({ startDate, endDate, notes, currentNoteKey, onSaveNote, onDeleteNote, isDarkMode, animatedStats }) {
  const [currentNote, setCurrentNote] = useState("");
  const [monthlyNotes, setMonthlyNotes] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [activeTab, setActiveTab] = useState("date");
  const [animatedNumbers, setAnimatedNumbers] = useState({ totalNotes: 0, dateNotes: 0, rangeNotes: 0 });

  // Load monthly notes from localStorage on mount
  useEffect(() => {
    try {
      const savedMonthly = localStorage.getItem("calendar-monthly-notes");
      if (savedMonthly) {
        setMonthlyNotes(savedMonthly);
      }
    } catch (error) {
      console.error("Failed to load monthly notes:", error);
    }
  }, []);

  // Load date/range-specific note when selection changes
  useEffect(() => {
    if (currentNoteKey && notes[currentNoteKey]) {
      setCurrentNote(notes[currentNoteKey]);
    } else {
      setCurrentNote("");
    }
  }, [currentNoteKey, notes]);

  // Save monthly notes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("calendar-monthly-notes", monthlyNotes);
    } catch (error) {
      console.error("Failed to save monthly notes:", error);
    }
  }, [monthlyNotes]);

  // Save current note (date/range specific)
  const handleSaveCurrentNote = (text) => {
    setCurrentNote(text);
    if (currentNoteKey) {
      onSaveNote(currentNoteKey, text);
      if (text.trim()) {
        setSaveStatus("Saved ✓");
      } else {
        setSaveStatus("");
      }
      
      const timer = setTimeout(() => setSaveStatus(""), 2000);
      return () => clearTimeout(timer);
    }
  };

  const handleDeleteNote = () => {
    if (currentNoteKey && notes[currentNoteKey]) {
      onDeleteNote(currentNoteKey);
      setCurrentNote("");
      setSaveStatus("Deleted ✓");
      
      const timer = setTimeout(() => setSaveStatus(""), 2000);
      return () => clearTimeout(timer);
    }
  };

  const handleClearMonthlyNotes = () => {
    setMonthlyNotes("");
    setSaveStatus("Cleared ✓");
    
    const timer = setTimeout(() => setSaveStatus(""), 2000);
    return () => clearTimeout(timer);
  };

  const getNoteLabel = () => {
    if (!startDate) return "Select a date to add notes";
    if (endDate) {
      return `Notes for ${startDate.toLocaleDateString()} → ${endDate.toLocaleDateString()}`;
    }
    return `Notes for ${startDate.toLocaleDateString()}`;
  };

  const getNoteStats = () => {
    const totalNotes = Object.values(notes).filter(n => n.trim()).length;
    const rangeNotes = Object.keys(notes).filter(k => k.startsWith('range_') && notes[k].trim()).length;
    const dateNotes = Object.keys(notes).filter(k => k.startsWith('date_') && notes[k].trim()).length;
    return { totalNotes, rangeNotes, dateNotes };
  };

  const stats = getNoteStats();

  // Animate numbers counting up
  useEffect(() => {
    if (animatedStats) {
      const duration = 1000;
      const steps = 30;
      const interval = duration / steps;
      
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setAnimatedNumbers({
          totalNotes: Math.round(stats.totalNotes * progress),
          dateNotes: Math.round(stats.dateNotes * progress),
          rangeNotes: Math.round(stats.rangeNotes * progress),
        });
        
        if (step >= steps) {
          clearInterval(timer);
          setAnimatedNumbers(stats);
        }
      }, interval);
      
      return () => clearInterval(timer);
    } else {
      setAnimatedNumbers(stats);
    }
  }, [stats, animatedStats]);

  return (
    <div className="space-y-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className={`rounded-lg p-2 elastic-hover ${
          isDarkMode ? "bg-blue-900/50" : "bg-blue-50"
        }`}>
          <div className="text-2xl font-bold text-blue-600">{animatedNumbers.totalNotes}</div>
          <div className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>Total Notes</div>
        </div>
        <div className={`rounded-lg p-2 elastic-hover ${
          isDarkMode ? "bg-green-900/50" : "bg-green-50"
        }`}>
          <div className="text-2xl font-bold text-green-600">{animatedNumbers.dateNotes}</div>
          <div className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>Date Notes</div>
        </div>
        <div className={`rounded-lg p-2 elastic-hover ${
          isDarkMode ? "bg-purple-900/50" : "bg-purple-50"
        }`}>
          <div className="text-2xl font-bold text-purple-600">{animatedNumbers.rangeNotes}</div>
          <div className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>Range Notes</div>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 border-b ${
        isDarkMode ? "border-gray-700" : "border-gray-200"
      }`}>
        <button
          onClick={() => setActiveTab("date")}
          className={`px-4 py-2 font-medium text-sm transition ${
            activeTab === "date"
              ? "text-blue-600 border-b-2 border-blue-600"
              : isDarkMode
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Date/Range Notes
        </button>
        <button
          onClick={() => setActiveTab("monthly")}
          className={`px-4 py-2 font-medium text-sm transition ${
            activeTab === "monthly"
              ? "text-blue-600 border-b-2 border-blue-600"
              : isDarkMode
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Monthly Notes
        </button>
      </div>

      {/* Date/Range Notes Tab */}
      {activeTab === "date" && (
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className={`font-semibold text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}>{getNoteLabel()}</h3>
            <div className="flex gap-2 items-center">
              {saveStatus && (
                <span className="text-xs text-green-600 font-medium">
                  {saveStatus}
                </span>
              )}
              {currentNoteKey && notes[currentNoteKey] && (
                <button
                  onClick={handleDeleteNote}
                  className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition hover:scale-105"
                  title="Delete this note"
                >
                  🗑️ Delete
                </button>
              )}
            </div>
          </div>

          <textarea
            value={currentNote}
            onChange={(e) => handleSaveCurrentNote(e.target.value)}
            placeholder={
              startDate
                ? "Add notes for this date range..."
                : "Click on dates to select a range, then add notes here..."
            }
            disabled={!startDate}
            className={`notes-bg w-full h-40 p-3 rounded-lg outline-none resize-none border focus:border-blue-400 transition disabled:opacity-50 disabled:cursor-not-allowed ${
              isDarkMode 
                ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500" 
                : "border-gray-200"
            }`}
          />

          {startDate && endDate && (
            <p className={`text-xs mt-2 ${isDarkMode ? "text-gray-500" : "text-gray-500"}`}>
              💡 Note is attached to this specific date range
            </p>
          )}
        </div>
      )}

      {/* Monthly Notes Tab */}
      {activeTab === "monthly" && (
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className={`font-semibold text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}>
              General Notes - {new Date().toLocaleString("default", { month: "long", year: "numeric" })}
            </h3>
            <div className="flex gap-2 items-center">
              {monthlyNotes && (
                <button
                  onClick={handleClearMonthlyNotes}
                  className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition hover:scale-105"
                  title="Clear all monthly notes"
                >
                  🗑️ Clear
                </button>
              )}
            </div>
          </div>

          <textarea
            value={monthlyNotes}
            onChange={(e) => setMonthlyNotes(e.target.value)}
            placeholder="Add general notes, reminders, or memos for this month..."
            className={`notes-bg w-full h-40 p-3 rounded-lg outline-none resize-none border focus:border-blue-400 transition ${
              isDarkMode 
                ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500" 
                : "border-gray-200"
            }`}
          />

          <p className={`text-xs mt-2 ${isDarkMode ? "text-gray-500" : "text-gray-500"}`}>
            💡 These notes are for the entire month and persist across sessions
          </p>
        </div>
      )}
    </div>
  );
}