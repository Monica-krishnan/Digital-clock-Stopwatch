<<<<<<< HEAD
# TIMEZONE — Digital Clock & Stopwatch

A responsive web application featuring a live 12-hour **Digital Clock** and a centisecond-precision **Stopwatch** with persistent lap history, built with vanilla HTML, CSS, and JavaScript.

## Features

- **Digital Clock**
  - Displays current time in 12-hour format (`HH:MM:SS`) with `AM`/`PM` indicator.
  - Shows the full current date formatted with `en-IN` locale options.
  - Updates automatically every second.

- **Stopwatch**
  - Displays elapsed time in `HH:MM:SS.CC` format using `performance.now()`.
  - **Start**: Starts the timer from `00:00:00.00`.
  - **Stop**: Stops the timer and resets the display to `00:00:00.00` without erasing saved lap history.
  - **Pause / Resume**: A single toggling button that switches from `Pause` to `Resume` when paused, and back to `Pause` when resumed.
  - **Lap**: Records the current elapsed time into the lap history list while running.
  - **Saved Lap History**: Laps are saved automatically in `localStorage` (`timezone_stopwatch_laps`), so they remain intact after stopping the timer or reloading the page.
  - **Clear History**: Clears all stored laps from both the UI and `localStorage`.

## Project Structure

```text
Digital-clock-Stopwatch/
├── indext.html   # Page markup for the digital clock and stopwatch
├── style.css     # Dark-theme styling, responsive layout, and button states
├── script.js     # Clock updates, stopwatch state machine, and localStorage persistence
└── README.md     # Project documentation
```

## Getting Started

No installation, build tools, or external dependencies are required.

1. Download or clone the repository.
2. Open `indext.html` in any modern web browser.
# NEXORA — Responsive Landing Page

## Internship Details

- Organization: CODETECH IT SOLUTIONS
- Intern ID: CIS425
- Project: Digital-clock-Stopwatch
- Technologies: HTML, CSS, JavaScript

