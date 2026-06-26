# Course Management Dashboard

A small, production-style Angular application for managing courses in an educational
platform. It supports listing, searching, filtering, sorting, paginating, creating,
editing, viewing and deleting courses, with clean architecture and a polished,
responsive UI.

> Built as the **Angular Developer Technical Task** — Course Management Dashboard.

---

## ✨ Short Description

The dashboard lets users browse a catalogue of courses and perform full CRUD
operations. Data is persisted in the browser via **Local Storage** (seeded with demo
data on first run) behind a small service layer that mimics an async API, so the UI
properly exercises **loading, empty and error** states.

---

## 🛠️ Technologies Used

| Area | Choice |
| --- | --- |
| Framework | **Angular 21** (standalone components, **zoneless** change detection, signals) |
| Language | TypeScript (strict mode) |
| Styling | **Tailwind CSS v4** (via PostCSS) |
| Forms | Angular **Reactive Forms** |
| Routing | Angular Router (lazy-loaded feature, route guards, component input binding) |
| State | Angular **Signals** (`signal` / `computed`) + RxJS for async data access |
| Persistence | Browser **Local Storage** |
| Testing | **Vitest** + Angular TestBed |

No UI component library is used — all components (table, modal, toasts, pagination,
badges, skeletons) are hand-built with Tailwind for full control and zero bloat.

---

## ✅ Features Implemented

**Core requirements**

- 📋 **Courses list** — responsive table (desktop) / cards (mobile)
- 🔎 **Search** by course name or instructor (debounced)
- 🧮 **Filter** by status (Active / Draft / Archived)
- ➕ **Add** a new course (Reactive Forms with validation)
- ✏️ **Edit** an existing course
- 🗑️ **Delete** a course **after confirmation**
- 👁️ **Course details** page with a Back button
- ⏳ **Loading**, **empty** and **error** states everywhere data is loaded
- 🧱 Services separate data/business logic from components
- 🧾 TypeScript interfaces/models for course data
- ♻️ Reusable components (table, pagination, badges, dialog, toasts, …)

**Validation rules (Add / Edit form)**

| Field | Rules |
| --- | --- |
| Course Name | Required, min 3 characters |
| Instructor Name | Required |
| Category | Required |
| Duration (hours) | Required, number, greater than 0 |
| Price | Required, number, minimum 0 |
| Status | Required (Active / Draft / Archived) |
| Description | Optional, max 500 characters (live counter) |

---

## 🎁 Bonus Features

- ✅ **Pagination** (windowed page numbers + range summary)
- ✅ **Sorting** (clickable table headers on desktop, sort dropdown on mobile)
- ✅ **Confirmation modal** (promise-based, reusable for any confirm action)
- ✅ **Toast notifications** (success / error, auto-dismiss)
- ✅ **Lazy-loaded feature module** (the entire `courses` area is a separate chunk)
- ✅ **Route guard** — `CanDeactivate` warns about unsaved changes when leaving the form
- ✅ **Loading skeletons** (mirror the real table/card layout)
- ✅ **Reusable, generic table component** (column config + projected row template)
- ✅ **Basic unit tests** (26 tests across services, validators and components)
- ✅ **Clean, scalable folder structure** (core / shared / features)
- ✅ Fully **responsive** and keyboard/ARIA friendly

---

## 🚀 How to Run the Project

**Prerequisites:** Node.js 20.19+ or 22.12+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
ng serve
# (or: npm start)
```

Then open **http://localhost:4200/**.

### Build for production

```bash
ng build
```

Artifacts are emitted to `dist/course-management-dashboard/`.

### Run unit tests

```bash
ng test
# (or: npm test)
```

---

## 💾 Mock API / Local Storage Explanation

This project uses **Option 2 – Local Storage** (a fully clean CRUD implementation),
so it runs with a single command and no separate backend process.

How it works:

- `StorageService` (`core/services`) is a thin, defensive, type-safe wrapper over
  `localStorage` (JSON serialisation, graceful fallbacks).
- `CourseService` (`features/courses/services`) is the data/business-logic layer. It
  keeps an in-memory **signal** as the single source of truth, persists every change
  to local storage, and **seeds demo data** on first run (key: `cmd.courses`).
- All CRUD methods return **RxJS Observables with a small simulated latency**, so the
  UI can genuinely demonstrate loading and error states — and so swapping to a real
  HTTP backend later only touches this one service (replace the storage calls with
  `HttpClient`; the component contracts stay identical).

> To reset the data, clear the `cmd.courses` key from your browser's Local Storage
> (DevTools → Application → Local Storage) and refresh.

---

## 🗂️ Folder Structure

```
src/app/
├── core/                         # App-wide singletons
│   ├── guards/                   # unsaved-changes (CanDeactivate) guard
│   └── services/                 # storage, toast, confirm-dialog services
├── shared/                       # Reusable, feature-agnostic building blocks
│   ├── components/               # data-table, pagination, status-badge,
│   │                             #   confirm-dialog, toast-container, empty/error
│   │                             #   states, loading-skeleton, control-errors
│   ├── pages/                    # not-found (404)
│   └── validators/               # custom reactive-form validators
├── features/
│   └── courses/                  # Courses feature (lazy-loaded)
│       ├── components/           # course-filters, course-card
│       ├── models/               # Course interfaces & types
│       ├── pages/                # course-list, course-form, course-details
│       ├── services/             # course data service + seed data
│       └── courses.routes.ts     # feature routes
├── app.config.ts                 # providers (router, zoneless CD, input binding)
├── app.routes.ts                 # root routes (redirect, lazy feature, 404)
├── app.ts / app.html             # app shell (nav, outlet, global overlays)
└── styles.css                    # Tailwind import + design tokens
```

---

## 📝 Assumptions

- **Currency** is displayed in USD purely for formatting; values are unit-agnostic.
- **IDs** for new courses are generated client-side with `crypto.randomUUID()`; seed
  records keep simple numeric ids.
- **Search** matches both course name and instructor name (a superset of the
  "search by course name" requirement) for a more useful experience.
- A small artificial network delay (~450 ms) is added in the data service so that
  loading/skeleton states are visible; it is defined in one place and easy to change.
- "Greater than 0" for duration allows fractional hours (e.g. 1.5).

---

## 📦 Submission

| Field | Value |
| --- | --- |
| Candidate Name | _(your name)_ |
| Task Name | Course Management Dashboard |
| GitHub Repository Link | _(your repo URL)_ |
| Live Demo Link | _(optional)_ |
| Notes | Angular 21 (zoneless, standalone, signals) + Tailwind CSS v4; Local Storage CRUD; 26 passing unit tests. |
