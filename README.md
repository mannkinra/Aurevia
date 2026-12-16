# Aurevia — Historic Bathinda Smart Tourism Guide & React SPA

> A modern, responsive React Single-Page Application (SPA) showcasing the historic "Heart of Malwa" — Bathinda, Punjab. Features interactive maps, Web Speech audio narration, dynamic multi-filter exploration, a 4-step live budget trip wizard, offline-persisted bucket lists, photo gallery lightbox, and local concierge booking.

---

## 🌟 Table of Contents
1. [Project Overview & Key Features](#-project-overview--key-features)
2. [Compliance with Project Requirements](#-compliance-with-project-requirements)
3. [Technology Stack](#-technology-stack)
4. [Project Directory Structure](#-project-directory-structure)
5. [Getting Started & Installation](#-getting-started--installation)
6. [Git & GitHub Workflow](#-git--github-workflow)

---

## 🧭 Project Overview & Key Features

* **🏰 Rich Malwa Heritage Directory**: Curated destinations (Qila Mubarak, Damdama Sahib, Bathinda Lakes, Rose Garden, Chetak Park, Bir Talab Zoo), legendary Punjabi dhabas, sweet confectioners (original pure Desi Ghee Dhodha), and local activities.
* **🗺️ Interactive Map (Leaflet)**: Custom color-coded map pins with interactive popups for destinations, eateries, and activities.
* **🔊 Audio Guide (Web Speech API)**: Narrates historical background and trivia with real-time play/stop control.
* **🧙 4-Step Trip Wizard & Live Budget Calculator**: Dynamic spot selection, preset themes (*Heritage*, *Nature*, *Food Trail*), transport/dining/hotel tier toggles, and live real-time budget calculations per person and group.
* **❤️ Offline Persisted Bucket List**: `localStorage`-backed bucket list, visited spot tracking with dynamic progress bar, and saved custom itineraries.
* **📸 Masonry Inspiration Gallery & Lightbox**: Filterable photo gallery by category with full-screen image lightbox.
* **📝 Concierge Booking Desk**: Controlled multi-field inquiry form with live validation and toast notifications.
* **⌨️ Global Search (Ctrl+K)**: Instant keyboard-driven fuzzy search across all indexed spots.

---

## 🎯 Compliance with Project Requirements

The project satisfies all 9 project requirements as demonstrated below:

### 1. HTML + CSS Responsive Website
* **Semantic HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
* **Responsive Styling**: Mobile-first responsive grids and flexbox in `src/styles/index.css` and `src/styles/components.css`.
* **Mobile Drawer**: Responsive navigation hamburger drawer toggled on screens < 900px.
* **Print Stylesheets**: Dedicated `@media print` rules for clean PDF printing of generated itineraries.

### 2. JavaScript DOM & Events
* **Keyboard Navigation**: Global shortcut listener for <kbd>Ctrl</kbd>+<kbd>K</kbd> / <kbd>Cmd</kbd>+<kbd>K</kbd> to open SearchModal, <kbd>Escape</kbd> to dismiss modals, and Arrow Up / Arrow Down / Enter to navigate search results.
* **Form & Click Events**: Synthetic click handlers, backdrop overlay click dismissals, multi-select toggles, and dynamic tab switching.
* **Leaflet DOM Binding**: Direct DOM lifecycle attachment of OpenStreetMap tiles and custom HTML DivIcon markers.

### 3. ES6+ Features
* **Modules**: Modern `import` and `export` statements across all components and contexts.
* **Destructuring & Arrow Functions**: Used consistently throughout the application.
* **Modern Array & Object Methods**: `map()`, `filter()`, `reduce()`, `find()`, `Set()` operations for unique categories.
* **Template Literals, Spread/Rest**: Object and array spreading (`[...prev, id]`, `{ ...prev, [id]: value }`).
* **Nullish Coalescing (`??`) & Optional Chaining (`?.`)**: Safe navigation through item attributes.

### 4. Fetch API + async/await
* Implemented in `src/context/DataContext.jsx`:
  ```javascript
  const response = await fetch('/data/data.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const jsonData = await response.json();
  ```
* Includes `try...catch` error handling, loading spinners, and graceful fallback states.

### 5. React Components, Props & State
* **Component Modularity**: Atomic, reusable components (`SpotCard`, `Navbar`, `Footer`, `SearchModal`, `LeafletMap`, `LightboxModal`, `FAQAccordion`, `ToastContainer`).
* **Props Passing**: Spot data, callbacks (`onClose`, `onOpenSearch`), and configuration flags passed cleanly via props.
* **Lifted State**: Global application state managed via React Context providers (`DataContext`, `FavoritesContext`).

### 6. useState, useEffect, useRef
* **`useState`**:
  * Filter criteria, sliders, active tabs in `ExplorePage.jsx`.
  * Multi-step wizard state & live budget options in `PlannerPage.jsx`.
  * Form inputs, active photo in lightbox, mobile drawer menu.
* **`useEffect`**:
  * Asynchronous data loading in `DataContext.jsx`.
  * `localStorage` synchronization for favorites, visited spots, and custom reviews.
  * Window event listeners for global keyboard shortcuts.
  * Document title updates and route change scroll-to-top in `App.jsx`.
  * Web Speech synthesis cleanup on component unmount in `useSpeechSynthesis.js`.
* **`useRef`**:
  * `inputRef`: Auto-focusing search input when modal opens in `SearchModal.jsx`.
  * `mapContainerRef` & `mapInstanceRef`: Storing Leaflet map instance and container in `LeafletMap.jsx`.
  * `utteranceRef`: Managing active `SpeechSynthesisUtterance` instance in `useSpeechSynthesis.js`.

### 7. React Router
* Client-side routing with `react-router-dom` v6 in `src/App.jsx` and `src/main.jsx`:
  * `<BrowserRouter>` root wrapper.
  * `<Routes>` and `<Route>` definitions for `/`, `/explore`, `/details/:id`, `/planner`, `/favorites`, `/about`, and `*` (404 Page).
  * `<Link>` and `<NavLink>` with active styling indicators.
  * Hooks: `useNavigate()`, `useParams()`, `useSearchParams()`, `useLocation()`.

### 8. Forms & Controlled Components
* **Concierge Inquiry Form** (`src/pages/AboutPage.jsx`): Controlled state (`name`, `phone`, `email`, `tourType`, `date`, `groupSize`, `message`) with validation and instant feedback.
* **Review Submission Form** (`src/pages/DetailsPage.jsx`): Controlled author, rating select, and review textarea with immediate local persistence.
* **Search & Filters** (`src/pages/ExplorePage.jsx`): Controlled keyword text input, budget range slider (`min=0 max=1000 step=50`), rating dropdown, and category checkboxes.
* **Newsletter Subscription** (`src/components/Footer.jsx`): Controlled email field with submit feedback.
* **Wizard Preference Forms** (`src/pages/PlannerPage.jsx`): Controlled radio buttons and travelers slider.

### 9. Git / GitHub Basics
* Clean Git initialization (`git init`).
* Well-structured `.gitignore` excluding `node_modules/`, `dist/`, build artifacts, and OS files.
* Semantic versioning and meaningful commit history.
* Step-by-step GitHub repository publishing guide included below.

---

## 💻 Technology Stack

* **Frontend Library**: React 18
* **Routing**: React Router DOM 6
* **Build Tool & Dev Server**: Vite 5
* **Mapping**: Leaflet 1.9
* **Icons**: Font Awesome 6
* **Typography**: Outfit, Plus Jakarta Sans, Inter (Google Fonts)

---

## 📂 Project Directory Structure

```
Bathinda tour-2 - Copy/
├── index.html                  # Vite HTML entry point
├── package.json                # Dependencies & build scripts
├── vite.config.js              # Vite configuration
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
├── public/
│   ├── data/
│   │   └── data.json           # JSON database (destinations, eateries, activities, gallery, faqs)
│   └── assets/
│       └── images/             # 9 verified high-resolution images
└── src/
    ├── main.jsx                # React root with BrowserRouter
    ├── App.jsx                 # Routes & global layout
    ├── context/
    │   ├── DataContext.jsx     # Fetch API data provider
    │   └── FavoritesContext.jsx# Bucket list & toast context
    ├── hooks/
    │   ├── useSpeechSynthesis.js# Audio guide hook (useState, useEffect, useRef)
    │   └── useDebounce.js      # Debounced search hook
    ├── components/
    │   ├── Navbar.jsx          # Dynamic navigation bar
    │   ├── Footer.jsx          # Footer with controlled newsletter
    │   ├── SearchModal.jsx     # Global search modal (Ctrl+K)
    │   ├── SpotCard.jsx        # Reusable spot card
    │   ├── LeafletMap.jsx      # Interactive map component
    │   ├── LightboxModal.jsx   # Photo gallery lightbox
    │   ├── FAQAccordion.jsx    # Expandable FAQ accordion
    │   └── Toast.jsx           # Notification container
    ├── pages/
    │   ├── HomePage.jsx        # Landing page
    │   ├── ExplorePage.jsx     # Directory with filters & map
    │   ├── DetailsPage.jsx     # Deep dive spot view & audio guide
    │   ├── PlannerPage.jsx     # 4-step wizard & live budget calculator
    │   ├── FavoritesPage.jsx   # Bucket list & masonry gallery
    │   ├── AboutPage.jsx       # Heritage & concierge booking form
    │   └── NotFoundPage.jsx    # 404 error page
    └── styles/
        ├── index.css           # Global design system & theme
        └── components.css      # Component enhancements & print CSS
```

---

## 🚀 Getting Started & Installation

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18 or higher)
* `npm` package manager

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🐙 Git & GitHub Workflow

To initialize and push this project to a new GitHub repository:

```bash
# 1. Initialize local Git repository
git init

# 2. Stage all files
git add .

# 3. Create initial commit
git commit -m "feat: initial commit for Aurevia React SPA satisfying all 9 requirements"

# 4. Set default branch to main
git branch -M main

# 5. Link to your GitHub remote repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/aurevia-bathinda-guide.git

# 6. Push to GitHub
git push -u origin main
```


## MySQL Login Setup
See [`backend/README.md`](backend/README.md) for setting up the MySQL database and running the login API.
