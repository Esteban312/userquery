# GitHub Profile Explorer

A lightweight web app that lets you search for any GitHub user and preview their
public profile — avatar, name, bio, location, website, followers, following,
repositories, and account dates — all pulled live from the GitHub REST API.

## Description

Type a GitHub username, hit **Search**, and the app fetches that user's public
data through the GitHub API and renders it in a clean, responsive profile card.
If the user doesn't exist or a network error occurs, a friendly message is shown
directly in the interface.

## Technologies

- HTML
- CSS
- JavaScript (Vanilla)
- Fetch API
- GitHub REST API

No frameworks or external libraries are used — just plain HTML, CSS, and JavaScript.

## Original implementation

The first version of the project worked correctly but was built as a practice
exercise, with a few habits worth improving:

- Data was displayed inside **two separate `<table>` elements** — one for desktop
  and one for mobile — toggled with CSS media queries.
- The search button used an **inline `onclick` handler** (`onclick="showMeData()"`).
- Errors (like a non-existent user) were reported with **`alert()`** pop-ups.
- Styling was **basic**, with hardcoded colors, `vw`-based sizing, and repeated rules.
- The footer used a **3px font size** and could render inconsistently.

## Improvements implemented

- **New visual design** — a modern, minimalist dark theme inspired by GitHub,
  Vercel, and Linear, using cards, soft shadows, rounded corners, and a clear
  visual hierarchy.
- **Single responsive layout** — the two competing tables were replaced by one
  responsive design based on a stats grid and a details grid that adapts from
  mobile to desktop. No overflow on small screens.
- **Animations** — the profile card fades and slides in on each new search, and a
  shimmer skeleton is shown while data loads. All motion is subtle and respects
  `prefers-reduced-motion`.
- **Refactored JavaScript** — cached DOM references, `const`/`let` used correctly,
  reusable helper functions, `async/await` with `try/catch`, input validation
  before fetching, and no unnecessary global variables.
- **`onclick` replaced with `addEventListener`** — all events are now registered
  from JavaScript; there are no inline event attributes in the HTML.
- **Friendlier error handling** — `alert()` was removed. Missing users and network
  failures now show inline, accessible status messages.
- **Accessibility** — proper labels, `aria-live` regions, visible focus states,
  keyboard-friendly form submission, and improved color contrast.
- **Reorganized CSS** — CSS custom properties (`:root`) for colors, spacing, and
  radii; sections grouped logically; consistent naming and no repeated rules.
- **Fixed footer** — proper sizing, spacing, and integration with the design while
  keeping the author credit.
- **Security** — all API-provided strings are HTML-escaped before being rendered.

## Use of Artificial Intelligence

This project was modernized using AI as an assistance tool during the process. AI
helped with:

- analyzing the existing code,
- proposing visual and UX improvements,
- refactoring the JavaScript and CSS,
- writing this documentation.

The core logic of the application — searching a GitHub user, consuming the API, and
displaying the returned data — was kept intact. AI was used only as a support tool
throughout the modernization, not to change what the app fundamentally does.

## Author

Built by [Esteban Quinteros](https://esteban312.github.io).
