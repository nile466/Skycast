# SkyCast · Weather Dashboard (Phase 1: Frontend)

## Run it

```bash
cd weather-dashboard
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Features (Phase 1)
- Search any city (dummy data; unknown cities get stable, varied results)
- Animated loading skeleton
- Current conditions, stats, and 5-day outlook
- Background theme changes with the weather condition
- °C / °F toggle
- Recent searches (latest 10), delete one, or clear all, stored in localStorage
- Responsive: sidebar on desktop, collapsible on mobile
- "Sign in" button is a placeholder for Phase 6

## Project structure
```
src/
  App.jsx                  main state and layout
  main.jsx                 entry point
  index.css                Tailwind + custom animations
  data/dummyWeather.js     dummy data (replaced in Phase 3)
  components/
    SearchBar.jsx
    WeatherCard.jsx
    HistoryPanel.jsx
    Icons.jsx
```

## Where Phases 2–5 plug in
| Current (Phase 1) | Replaced by |
|---|---|
| `getDummyWeather()` | `axios.get('/api/weather/' + city)` (Phase 5) |
| `localStorage` history | `GET/POST/DELETE /api/history` (Phases 2, 4, 5) |
| "Sign in" button | Login/Register pages with JWT (Phase 6) |
