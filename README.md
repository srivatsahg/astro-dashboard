# Minimal Dashboard

A sleek, minimalistic dashboard application built with Astro, AlpineJS, and SQLite. It provides an aesthetic interface for organizing your work and personal categories, embedding links, and smoothly reordering items exactly how you need them.

## High Level Features

* **Panel Segmentation**: Organize entirely separate dashboard instances using top-level panels (e.g., *Work* vs *Personal*). Switching panels is near instantaneous and fully preserves state.
* **Categories & Links**: Modular structure allowing you to build categorized sets of links.
* **Dynamic Reordering**: Using SortableJS, you can effortlessly drag and drop categories or links within the UI to keep your workflow perfectly arranged.
* **Invisible Interface Elements**: Action items like 'EDIT' or 'DEL' elegantly stay hidden to preserve a clean aesthetic and are instantly revealed seamlessly on mouse hover.
* **Rapid UI Components**: Lightweight frontend logic powered by AlpineJS keeps the dashboard snappy, responsive, and completely rid of heavy Javascript bundles.
* **Aesthetic Focus**: Curated typography, crisp borders, dark mode syntax, and terminal-esque accents create a premium 'hacker-chic' aesthetic without being overbearing.

## Setting up Instructions

1. **Clone the repository** and open the `astro-dashboard` directory.
2. **Install all necessary Node modules**:
   ```bash
   npm install
   ```
3. **Run the local development server**:
   ```bash
   npm run dev
   ```
4. Access the completely local app locally:
   `http://localhost:4321` (or whichever port is defined by Astro).

Because the database uses `better-sqlite3`, it will automatically spin up `dashboard.db` in your project folder completely on its own!

## Troubleshooting

- **No Panels Available / Stuck Loading**: Make sure your local SQLite process is accessible and you did not delete `dashboard.db` inadvertently during a session.
- **Can't Edit or Reorder Elements**: Make sure Javascript is enabled. SortableJS and AlpineJS need standard browser JS runtimes to function properly.
- **Missing `db-helpers.js` Route Error**: The Astro build routes rely natively on standard node exports. Make sure you use Node versions > 16+ ensuring built-in sqlite libraries execute smoothly.

Contact me : vatsag.com for any other issues
