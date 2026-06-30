# Hachi

Hachi is a modern Japan travel and work discovery website. It helps users explore Japanese cities, search live Japan job listings, start applications through real employer links, and plan Japan trips with saved booking details.

The experience is built around a polished visual interface: cinematic city sections, animated navigation, smooth page transitions, and practical forms that keep the user close to the next action.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge)
![Supabase](https://img.shields.io/badge/Supabase-Optional-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

## Product Summary

Hachi is designed for people interested in Japan who want two things in one place:

- Find real job listings in Japan.
- Plan a Japan trip with a simple guided flow.

The jobs page is the main functional surface. Users can search live jobs through JSearch/RapidAPI, browse compact job cards, select a role, enter application details, and open the official employer listing to complete the application.

## User View

### What Users Can Do

| Area | User Action | Result |
| --- | --- | --- |
| Home | Enter the branded Hachi experience | See the visual identity and navigate the site |
| Work / Projects | Search Japan jobs | Live listings load from JSearch/RapidAPI |
| Work / Projects | Select a job | The right-side apply panel updates |
| Work / Projects | Save application details | Details are stored locally in the browser |
| Work / Projects | Open listing | User continues on the real employer/apply page |
| Planning | Enter trip details | Booking request is saved when Supabase is configured |
| Planning | Generate itinerary | Groq creates a live itinerary when configured |
| Agency | Explore the Japan agency/travel brand page | See the visual service experience |

### User Flow

```mermaid
flowchart LR
  A[User opens Hachi] --> B{What do they need?}
  B -->|Find work| C[Open Work page]
  B -->|Plan trip| D[Open Planning page]
  C --> E[Search live Japan jobs]
  E --> F[Select a role]
  F --> G[Fill apply panel]
  G --> H[Save details locally]
  H --> I[Open real employer listing]
  D --> J[Enter route, dates, travelers, budget]
  J --> K[Save booking request]
  K --> L[Generate itinerary]
```

## Key Features

### Live Job Search

- Searches real Japan job listings through RapidAPI JSearch.
- Uses the `/search-v2` endpoint.
- Uses `country=jp` for better Japan results.
- Normalizes returned job data into a clean UI model.
- Keeps job descriptions short inside list cards so the layout stays clean.
- Opens official employer/apply links instead of pretending to submit to every employer directly.

### Application Panel

- Right-side apply panel updates when a job is selected.
- Users can enter name, email, phone, and a short note.
- Application details are stored in browser local storage.
- The panel is scrollable, but the scrollbar is hidden for a cleaner UI.

### Japan City Experience

The Work page rotates through:

- Tokyo
- Osaka
- Kyoto
- Nagoya

Each city changes the hero image, title, and short supporting line.

### Trip Planning

- Users enter route, dates, traveler count, budget, interests, starting point, and address.
- Supabase can save booking requests to a `tour_bookings` table.
- Groq can generate a structured Japan itinerary.
- If Groq is not configured, the app still returns a demo itinerary.

### Motion And Navigation

- GSAP-powered page transition stairs.
- Fullscreen animated navigation.
- Compact fixed navbar.
- Responsive layouts for desktop and mobile.

## Developer View

### Tech Stack

| Layer | Tooling |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 + custom CSS |
| Routing | React Router |
| Animation | GSAP + `@gsap/react` |
| Jobs API | JSearch through RapidAPI |
| Trip AI | Groq Chat Completions |
| Booking Storage | Supabase |
| Package Manager | npm |

### Architecture

```mermaid
flowchart TB
  Browser[User Browser] --> ReactApp[React + Vite App]
  ReactApp --> Router[React Router]
  Router --> Home[Home Page]
  Router --> Agency[Agency Page]
  Router --> Planning[Planning Page]
  Router --> Projects[Work / Projects Page]
  Projects --> JobsService[src/services/jobs.js]
  Planning --> TripsService[src/services/trips.js]
  Planning --> BookingService[src/services/bookings.js]
  JobsService --> RapidAPI[JSearch RapidAPI]
  TripsService --> Groq[Groq API]
  BookingService --> Supabase[Supabase]
  Projects --> LocalStorage[Browser Local Storage]
```

### Folder Structure

```text
src/
  App.jsx
  main.jsx
  index.css
  components/
    common/
      Stairs.jsx
    home/
      HomeBottomText.jsx
      HomeHeroText.jsx
      Video.jsx
    navigation/
      Fullscreennav.jsx
      HachiLogo.jsx
      Navbar.jsx
    projects/
      Projectcard.jsx
  pages/
    Home.jsx
    Agence.jsx
    Planning.jsx
    Projects.jsx
  services/
    bookings.js
    jobs.js
    trips.js
```

### Route Map

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home.jsx` | Hachi landing/home experience |
| `/agence` | `Agence.jsx` | Agency/service visual page |
| `/planning` | `Planning.jsx` | Japan trip planning and booking flow |
| `/projects` | `Projects.jsx` | Live Japan job search and application flow |

## Data Flow Charts

### Job Search Flow

```mermaid
sequenceDiagram
  participant U as User
  participant P as Projects.jsx
  participant J as jobs.js
  participant R as RapidAPI JSearch
  participant L as Local Storage

  U->>P: Search role and city
  P->>J: searchJobs({ query, location })
  J->>R: GET /search-v2?query=...&country=jp
  R-->>J: Live job data
  J-->>P: Normalized jobs
  P-->>U: Render job cards
  U->>P: Select job and fill form
  P->>L: Save application details
  P-->>U: Open official job listing
```

### Trip Planning Flow

```mermaid
sequenceDiagram
  participant U as User
  participant P as Planning.jsx
  participant B as bookings.js
  participant T as trips.js
  participant S as Supabase
  participant G as Groq

  U->>P: Submit trip form
  P->>B: saveTourBooking(form)
  B->>S: Insert tour booking when configured
  P->>T: planTrip(form)
  T->>G: Request itinerary when configured
  G-->>T: JSON itinerary
  T-->>P: Trip plan
  P-->>U: Display itinerary
```

## Environment Variables

Create a `.env` file in the app root.

```env
# Live Japan job search
VITE_RAPIDAPI_KEY=your_rapidapi_key
VITE_JSEARCH_HOST=jsearch.p.rapidapi.com
VITE_JSEARCH_PATH=/search-v2

# Optional AI itinerary generation
VITE_GROQ_API_KEY=your_groq_key
VITE_GROQ_MODEL=llama-3.3-70b-versatile

# Optional booking storage
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Security Note

Vite exposes `VITE_` environment variables to the browser bundle. This is acceptable for quick testing, but for a public production release, move private API calls behind a backend or serverless function so keys are not exposed in client code.

## Supabase Table

If you want real booking saves, create a `tour_bookings` table with columns matching `src/services/bookings.js`.

Suggested columns:

| Column | Type |
| --- | --- |
| `id` | uuid / text |
| `route` | text |
| `departing_date` | date nullable |
| `returning_date` | date nullable |
| `days` | integer nullable |
| `travelers` | integer |
| `starting_point` | text |
| `address` | text |
| `budget` | text |
| `interests` | text |
| `status` | text |

## Local Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Deployment

For platforms like Vercel, Netlify, or Render static hosting:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node project root | app root containing `package.json` |

Add the required environment variables in the hosting provider dashboard before building.

## Quality Checklist

- Live job search configured with RapidAPI.
- `/projects` loads real jobs.
- Apply panel scrolls without showing a visible scrollbar.
- Job cards show short descriptions.
- `npm run build` passes.
- Browser title shows `Hachi`.
- Environment variables are configured on the deployment platform.

## Current Limitations

- Direct job submission is not universal because each employer has its own application system. Hachi saves user details locally and opens the real listing for final submission.
- RapidAPI keys are visible in frontend builds while using `VITE_` variables directly.
- Supabase and Groq are optional; without them, booking and itinerary features fall back to demo behavior where implemented.

## Project Identity

Hachi is built as a clean, cinematic Japan experience with practical utility underneath: travel planning, job discovery, and real application links in one place.
