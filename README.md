# 📅 Wall Calendar

A beautiful, interactive wall calendar application built with React and Tailwind CSS. Features date range selection, holiday tracking, persistent notes, customizable themes, light/dark mode toggle, and smooth animations.

![React](https://img.shields.io/badge/React-19.2.4-blue)
![Vite](https://img.shields.io/badge/Vite-8.0.4-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2.2-38B2AC)

## ✨ Features

### 🌓 **Light/Dark Mode**
- **Toggle Button** - Beautiful sun/moon icon in top-left corner
- **Complete Theme Coverage** - All components support both modes
- **Persistent Preference** - Automatically saves your choice to localStorage
- **Smooth Transitions** - 0.3s ease animations between modes
- **Adaptive Colors**:
  - Light mode: Clean whites and light grays
  - Dark mode: Deep grays with proper contrast
  - Adjusted text colors, borders, and backgrounds
  - Custom dark lined paper effect for notes
- **Smart UI Elements**:
  - Dark mode stat cards with translucent backgrounds
  - Adjusted hover states for better visibility
  - Optimized note indicators and holiday emojis
  - Theme selector dropdown with dark styling

### 🎨 **Customizable Themes**
- **Nature** - Blue to green gradient with nature imagery
- **Ocean** - Blue to cyan gradient with ocean views
- **Sunset** - Orange to pink gradient with sunset backgrounds
- **Mountains** - Purple to indigo gradient with mountain scenery
- Smooth theme transitions and persistent theme selection

### 📝 **Notes System**
- **Date-Specific Notes** - Add notes to individual dates
- **Date Range Notes** - Select a range and add notes spanning multiple dates
- **Monthly Notes** - General notes for the entire month
- **Persistent Storage** - All notes saved to localStorage
- **Quick Stats** - Visual dashboard showing total, date, and range notes
- **Right-Click Delete** - Easy note deletion with confirmation

### 🎉 **Holiday Tracking**
- Built-in holiday calendar with emojis
- Holidays displayed on calendar grid
- Holiday badges in hero section
- Support for major Indian and international holidays:
  - New Year, Republic Day, Independence Day
  - Holi, Diwali, Christmas
  - Valentine's Day, Women's Day, and more

### 🗓️ **Calendar Features**
- **Month Navigation** - Previous/Next with flip animations
- **Today Button** - Quick jump to current month
- **Date Selection** - Click to select start and end dates
- **Visual Indicators**:
  - Today's date highlighted with animated ring
  - Selected range with blue background
  - Note indicators (green dots)
  - Holiday emojis on dates
- **Responsive Design** - Works on desktop and tablet

### 🎭 **Animations & UX**
- Smooth 3D flip animations for month transitions
- Hover effects on calendar cells
- Animated pulse effect for today's date
- Theme selector with dropdown
- Save/delete status indicators
- Tooltips with date, holiday, and note information

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wall-calender
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage Guide

### Selecting Date Ranges
1. **First click** - Sets the start date
2. **Second click** - Sets the end date (must be after start date)
3. **Click same date** - Resets selection
4. **Click earlier date** - Makes it the new start date

### Adding Notes
1. Select a date or date range on the calendar
2. Go to the "Date/Range Notes" tab in the Notes Panel
3. Type your note - it auto-saves as you type
4. Notes are linked to the specific date(s) selected

### Monthly Notes
1. Click the "Monthly Notes" tab
2. Add general notes for the current month
3. Notes persist across sessions via localStorage

### Managing Notes
- **Delete date/range notes**: 
  - Option 1: Right-click on the date in calendar
  - Option 2: Click the "🗑️ Delete" button in Notes Panel
- **Clear monthly notes**: Click the "🗑️ Clear" button in Monthly Notes tab

### Changing Themes
1. Click the 🎨 button in the top-right corner
2. Select from Nature, Ocean, Sunset, or Mountains
3. Theme applies immediately to the entire calendar

### 🌓 Switching Between Light and Dark Mode
1. Click the ☀️/🌙 button in the top-left corner
2. Mode switches instantly with smooth transition
3. Your preference is automatically saved
4. Preference persists across browser sessions

## 🏗️ Project Structure

```
wall-calender/
├── public/
│   ├── favicon.svg          # App favicon
│   └── icons.svg            # SVG icons
├── src/
│   ├── components/
│   │   ├── Calendar.jsx     # Main calendar component with state management
│   │   ├── CalendarGrid.jsx # Grid layout for days and weeks
│   │   ├── DayCell.jsx      # Individual day cell with interactions
│   │   └── NotesPanel.jsx   # Notes management interface
│   ├── App.jsx              # Root application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles and animations
├── .gitignore               # Git ignore rules
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠️ Tech Stack

### Core
- **React 19.2.4** - UI library with hooks and components
- **Vite 8.0.4** - Fast build tool and dev server
- **Tailwind CSS 4.2.2** - Utility-first CSS framework

### Libraries
- **date-fns 4.1.0** - Modern date utility library
- **@tailwindcss/vite** - Tailwind CSS Vite plugin

### Development
- **ESLint** - Code linting and quality
- **React Refresh** - Fast refresh for React components

## 🎨 Component Architecture

### `Calendar.jsx`
Main container component managing:
- Current month state and navigation
- Date range selection (start/end dates)
- Theme management
- Dark mode styling propagation
- Notes state and localStorage persistence
- Holiday data and filtering

### `CalendarGrid.jsx`
Renders the calendar grid:
- Week day headers (S M T W T F S)
- Day cells with proper alignment
- Flip animations for month transitions
- Passes holiday and note data to DayCell
- Dark mode text color adjustments

### `App.jsx`
Root application component featuring:
- Dark mode state management
- localStorage persistence for theme preference
- Toggle button with sun/moon icons
- Dark class application to document element
- Smooth background transitions

### `DayCell.jsx`
Individual day component featuring:
- Date display with formatting
- Visual states (today, selected, in-range)
- Holiday emoji indicators
- Note presence indicators
- Click and right-click handlers
- Hover animations
- Dark mode adaptive colors

### `NotesPanel.jsx`
Notes management interface with:
- Tabbed interface (Date/Range vs Monthly)
- Auto-saving textareas
- Note statistics dashboard
- Delete/clear functionality
- Status feedback indicators
- Dark mode adaptive styling

## 🔧 Configuration

### Adding New Holidays

Edit the `holidays` object in `Calendar.jsx`:

```javascript
const holidays = {
  "MM-DD": { name: "Holiday Name", emoji: "🎉" },
  // Example: "12-31": { name: "New Year's Eve", emoji: "🎆" }
};
```

### Adding New Themes

Edit the `themes` object in `Calendar.jsx`:

```javascript
const themes = {
  themeName: {
    name: "Display Name",
    primary: "from-color1 to-color2",  // Tailwind gradient
    accent: "bg-color",                 // Accent background
    light: "bg-color-50",              // Light background
    text: "text-color-600",            // Text color
    border: "border-color-200",        // Border color
    image: "image-url",                // Hero image URL
  }
};
```

### Customizing Animations

Edit CSS keyframes in `index.css`:
- `flipRight` - Forward month transition
- `flipLeft` - Backward month transition
- Adjust duration, timing, and transforms as needed

### 🌓 Dark Mode Customization

The dark mode implementation includes:

**CSS Configuration** (`index.css`):
```css
/* Dark mode variant */
@custom-variant dark (&:where(.dark, .dark *));

/* Dark mode transitions */
.dark-mode-transition {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

/* Dark lined paper for notes */
.dark .notes-bg {
  background: repeating-linear-gradient(
    to bottom,
    #1f2937,
    #1f2937 24px,
    #374151 25px
  );
}
```

**Toggle Implementation** (`App.jsx`):
- State management with localStorage
- Document class manipulation
- Icon switching (sun/moon)
- Persistent user preference

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 💾 Data Persistence

The app uses localStorage to persist:
- **Date/Range Notes**: Key `calendar-date-notes`
- **Monthly Notes**: Key `calendar-monthly-notes`
- **Dark Mode Preference**: Key `calendar-dark-mode`

Data structure:
```javascript
// Date notes
{
  "date_1234567890": "Note for specific date",
  "range_1234567890_1234999999": "Note for date range"
}

// Monthly notes
"Text content of monthly notes"
```

## 🌟 Key Features Implementation

### Date Range Selection Logic
- Smart date comparison using `getTime()`
- Automatic handling of out-of-order clicks
- Visual feedback for selection states

### Note Association
- Unique keys using timestamps
- Support for single dates and ranges
- Automatic loading when dates are selected

### Holiday Display
- Month-based filtering
- Emoji integration
- Tooltip information

### Theme System
- CSS gradient classes
- Dynamic image loading
- Consistent color application

### 🌓 Dark Mode System
- Tailwind CSS dark mode variant
- Conditional class application
- Smooth color transitions
- localStorage preference storage
- Document-level dark class management

## 🐛 Troubleshooting

### Notes not saving?
- Check browser localStorage is enabled
- Ensure no localStorage quota exceeded
- Check browser console for errors

### Themes not loading images?
- Verify internet connection (images from Unsplash)
- Check image URLs are accessible
- Images may be cached by browser

### Animations not smooth?
- Ensure hardware acceleration is enabled in browser
- Try reducing browser zoom level
- Check for GPU issues

### Dark mode not switching?
- Check browser console for errors
- Verify localStorage is enabled
- Try clearing browser cache
- Ensure JavaScript is enabled

## 🚀 Future Enhancements

Potential improvements:
- [ ] Export/Import notes functionality
- [ ] Multiple calendar views (week, day)
- [ ] Event creation and reminders
- [ ] System theme auto-detection
- [ ] Drag-and-drop date selection
- [ ] Note categories and tags
- [ ] Search functionality
- [ ] Print calendar view
- [ ] iCalendar export
- [ ] Mobile responsive optimizations
- [ ] Custom holiday calendars
- [ ] Note sharing capabilities

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

 