# Aurevia — Bathinda Smart Tourism Guide
## 🎓 College Project Presentation & Viva Guide (4-Member Team)

---

## 📌 Executive Summary
* **Project Name**: Aurevia — Smart Tourism Web Portal for Historic Bathinda
* **Tech Stack**: React 18 (SPA), Vite, React Router v6, React Context API, Leaflet Maps, Web Speech API, Vanilla CSS (CSS3 custom properties).
* **Target Audience**: Tourists, travelers, history buffs, and food enthusiasts visiting Bathinda ("Heart of Malwa"), Punjab.
* **Codebase Scale**: ~4,500 – 5,500 clean, modular lines of React (`.jsx`), JavaScript, and CSS.

---

## 👥 4-Teammate Module Breakdown & Presentation Script

### 🥇 Teammate 1 (Team Lead) — Architecture, Routing & Homepage
* **Files Assigned**: `src/main.jsx`, `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/pages/HomePage.jsx`, `src/styles/index.css`.
* **Key Responsibilities**:
  1. Setting up the Vite React build toolchain and Single-Page Application (SPA) container (`index.html` mounting `#root`).
  2. Configuring client-side routing using `react-router-dom` v6 (`<BrowserRouter>`, `<Routes>`, `<Route>`).
  3. Designing the global layout, responsive glassmorphism navigation bar with mobile drawer toggle, and footer with newsletter subscription.
  4. Developing the **Homepage** featuring hero search, quick category badges, city statistics bar, and curated highlights.
* **Viva Talking Points / Speech**:
  > *"Good morning respected evaluators. I am [Name], the team lead. I designed the core React SPA architecture and Homepage. We chose a Single Page Application approach using Vite and React 18, which eliminates multi-page reloads and provides instantaneous transitions. In `App.jsx`, I configured the client-side routes and wrapped the entire application with our global context providers (`DataProvider` and `FavoritesProvider`). On the Homepage, I implemented a controlled search form that dynamically navigates to the Explore page using `useNavigate()`, as well as a live statistics banner highlighting Bathinda's 1,400+ years of history and thermal lakes."*

---

### 🥈 Teammate 2 — Explore Engine, Filtering & Leaflet Maps
* **Files Assigned**: `src/pages/ExplorePage.jsx`, `src/components/SpotCard.jsx`, `src/components/SearchModal.jsx`, `src/components/LeafletMap.jsx`.
* **Key Responsibilities**:
  1. Creating the comprehensive **Explore Directory** for historical spots, lakes, parks, dhabas, and activities.
  2. Implementing high-performance multi-criteria filtering (search query, category pills, budget slider, minimum star rating) using `useMemo()`.
  3. Building the global `<SearchModal />` with keyboard shortcut listener (<kbd>Ctrl</kbd>+<kbd>K</kbd>) and arrow-key navigation.
  4. Integrating **Leaflet GIS Maps** with interactive GPS markers and popups for each Bathinda location.
* **Viva Talking Points / Speech**:
  > *"Respected evaluators, I am [Name]. I was responsible for the Explore and Discovery engine. To ensure instantaneous filtering without unnecessary re-renders, I used the `useMemo` hook to filter and sort destinations in real-time as the user drags the budget slider or selects category tags. I also built the interactive Leaflet map component which dynamically pins historical landmarks like Qila Mubarak and Bathinda Lake using latitude and longitude coordinates. Additionally, I implemented the global shortcut search modal triggered anywhere with `Ctrl+K`."*

---

### 🥉 Teammate 3 — Dynamic Spot Details, Web Speech Audio & Reviews
* **Files Assigned**: `src/pages/DetailsPage.jsx`, `src/hooks/useSpeechSynthesis.js`, `src/components/LightboxModal.jsx`, `src/components/Toast.jsx`.
* **Key Responsibilities**:
  1. Developing dynamic routing for spot details using `useParams()` (`/details/:id`).
  2. Integrating the browser's native **Web Speech API** through a custom `useSpeechSynthesis` hook to provide an interactive audio tour guide for tourists.
  3. Creating the **Photo Lightbox Modal** for immersive full-screen imagery.
  4. Implementing the interactive **User Review & Star Rating Submission** system with LocalStorage persistence.
* **Viva Talking Points / Speech**:
  > *"Hello examiners, I am [Name]. My module handles the Experience Details page and multimedia interactivity. Using `useParams()`, our app extracts the spot ID from the URL and dynamically renders rich historical facts, timings, ticket fees, and location coordinates. I integrated a native browser Audio Tour Guide using the Web Speech API (`SpeechSynthesis`), allowing tourists to listen to narrations about Razia Sultana and Qila Mubarak with Play/Pause controls. I also engineered the user review form which validates user input and immediately appends new ratings to `localStorage`."*

---

### 🏅 Teammate 4 — Trip Planner, Bucket List State & Concierge
* **Files Assigned**: `src/pages/PlannerPage.jsx`, `src/pages/FavoritesPage.jsx`, `src/pages/AboutPage.jsx`, `src/context/DataContext.jsx`, `src/context/FavoritesContext.jsx`.
* **Key Responsibilities**:
  1. Architecting the global state management using **React Context API** (`createContext`, `useContext`) to share data and favorites across all components.
  2. Building the **4-Step Interactive Trip Planner** wizard with preset itineraries (*Heritage*, *Nature*, *Food Trail*) and live budget calculation in INR (₹).
  3. Developing the **Saved Bucket List & Visited Tracker** with real-time exploration progress metrics.
  4. Creating the **Local Concierge Inquiry Form**, Emergency Directory, and FAQ Accordion.
* **Viva Talking Points / Speech**:
  > *"Good morning evaluators, I am [Name]. I implemented the Global State Management and the interactive Trip Planner. Using React Context (`FavoritesContext` and `DataContext`), state is seamlessly shared across all pages without prop-drilling. On the Trip Planner page, I created a 4-step wizard that dynamically calculates the total estimated budget for hotels, transport, and food based on the number of days and travelers. I also developed the offline-persisted Bucket List where users can check off visited spots, and the Local Concierge booking form on the About page."*

---

## 💡 Top 15 React & Web Viva Questions & Answers

### 1. Why did you use React instead of traditional multi-page HTML?
**Answer**: React creates a Single-Page Application (SPA). Instead of reloading the entire web page on every link click, React dynamically updates only the modified parts of the DOM using its Virtual DOM diffing algorithm. This results in faster page transitions, smooth user experience, and reusable component-driven code.

### 2. What is JSX?
**Answer**: JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows us to write HTML-like markup directly inside JavaScript files (`.jsx`). During build time, Vite/Babel compiles JSX into standard `React.createElement()` calls.

### 3. What is the difference between State and Props in React?
**Answer**:
* **Props** (Properties): Read-only data passed downwards from a parent component to a child component (unidirectional data flow).
* **State**: An internal, mutable data store managed within a component using `useState`. When state changes, React triggers a re-render of that component.

### 4. What is the React Context API and why did you use it?
**Answer**: The Context API (`createContext`, `useContext`) provides a way to pass data through the component tree without having to manually pass props down through intermediate levels (avoiding *prop drilling*). We used `DataContext` for destination data and `FavoritesContext` for bucket list bookmarks and toast alerts.

### 5. Why did you use `useMemo` in ExplorePage and PlannerPage?
**Answer**: `useMemo` caches the result of an expensive calculation between renders. On the Explore page, filtering hundreds of combinations of search queries, category tags, budget sliders, and ratings is recalculated only when the actual filter dependencies change, preventing UI lag.

### 6. How does client-side routing work with React Router?
**Answer**: React Router intercepts browser navigation events and URL changes (using the HTML5 History API) without sending a request to a web server. It matches the URL path against `<Route path="..." element={<Component />}>` and renders the corresponding component inside `<Routes>`.

### 7. How did you implement offline data persistence?
**Answer**: We synchronized user actions (such as saving favorite places, marking places as visited, and posting custom reviews) to the browser's `localStorage` via `JSON.stringify()` in `useEffect` hooks, and restored them on application load using `JSON.parse()`.

### 8. What is a Controlled Component in React?
**Answer**: A controlled component is a form input (like `<input>`, `<select>`, `<textarea>`) whose value is driven by React component state (`value={state}`) and updated through an `onChange` event handler (`onChange={(e) => setState(e.target.value)}`).

### 9. What is the purpose of `useEffect`?
**Answer**: `useEffect` lets functional components perform side effects such as data fetching (`fetch('/data/data.json')`), setting up event listeners (keyboard shortcut `Ctrl+K`), updating the document title, or syncing with `localStorage`.

### 10. How does the Web Speech API audio tour work?
**Answer**: In `useSpeechSynthesis.js`, we use `window.speechSynthesis` and create a `SpeechSynthesisUtterance(text)` object. When the tourist clicks "Play Audio Guide", the browser speaks the text narration. When they navigate away or click stop, `speechSynthesis.cancel()` cleans up the audio.

---

## 🚀 How to Run the Project Locally

```bash
# 1. Open project terminal in VS Code
cd "path/to/project"

# 2. Install dependencies (if needed)
npm install

# 3. Start development server
npm run dev
# -> Opens at http://localhost:5173

# 4. Production build test
npm run build
```
