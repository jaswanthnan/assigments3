# Countdown Timer

A simple and elegant countdown timer application built with React and Vite. Start, pause, and reset a countdown with a clean user interface.

## Features

- ⏱️ **Countdown Timer** - Set and run a countdown timer
- ⏸️ **Pause/Resume** - Pause the timer and resume it later
- 🔄 **Reset** - Reset the timer to start over
- 📱 **Responsive Design** - Works on desktop and mobile devices
- ⚡ **Fast Performance** - Built with Vite for optimized performance

## Tech Stack

- **React** - UI library
- **JavaScript** - Core functionality
- **Vite** - Build tool and dev server
- **CSS** - Styling
- **React Hooks** - State management with custom `useCountdown` hook

## Project Structure

```
countdown-timer/
├── src/
│   ├── components/
│   │   ├── TimerControls.jsx    # Play, Pause, Reset buttons
│   │   └── TimerDisplay.jsx     # Timer display and countdown logic
│   ├── hooks/
│   │   └── useCountdown.js      # Custom hook for countdown logic
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # App styles
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── public/                      # Static assets
├── package.json                 # Project dependencies
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── index.html                  # HTML template
```

## Installation

1. Clone or navigate to the project directory:
```bash
cd countdown-timer
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Server

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

Build the project:
```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Use the Timer

1. **Set Time** - Enter the number of seconds in the input field
2. **Start** - Click the Start/Play button to begin the countdown
3. **Pause** - Click Pause to temporarily stop the countdown
4. **Resume** - Click Play again to continue from where you paused
5. **Reset** - Click Reset to clear the timer and start over

## Components

### `TimerDisplay.jsx`
Displays the current countdown time and manages the timer logic.

### `TimerControls.jsx`
Provides buttons to start, pause, and reset the timer.

### `useCountdown.js`
Custom React hook that handles the countdown logic and state management.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
