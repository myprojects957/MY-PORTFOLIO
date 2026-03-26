# Ganesh Mane Portfolio

Modern, responsive personal portfolio built with HTML, Tailwind CSS (CDN), and Vanilla JavaScript.

## Live Sections

- Home / Hero
- About
- Skills
- Projects
- Resume
- Contact

## Features

- Dark-first visual theme
- Sticky header with responsive navigation
- Mobile hamburger menu with toggle behavior
- Animated role text in hero section
- Floating particles and glow effects
- Scroll reveal animations using Intersection Observer
- Active nav-link highlight while scrolling
- Top scroll progress indicator
- Back-to-top button
- Preloader with safe fallback hide logic
- Project cards with live demo and GitHub links
- Resume download button
- Frontend contact form with toast feedback

## Tech Stack

- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Custom CSS animations

## Project Structure

- index.html
- css/styles.css
- js/script.js
- js/animations.js
- assets/
   - profile.jpg
   - resume.pdf
   - project thumbnails
   - skill icons

## Run Locally

1. Open this folder in VS Code.
2. Open index.html in your browser.
3. Recommended: use Live Server for easier preview and reload.

## Customization Guide

Update personal info in index.html:
- Name, title, and intro text
- About and strengths content
- Skills and progress bars
- Project titles, descriptions, and links
- Email, LinkedIn, and GitHub links

Update assets:
- Replace assets/profile.jpg with your profile photo
- Replace assets/resume.pdf with your latest resume
- Replace project thumbnail files in assets/

Update behavior in JavaScript:
- js/script.js for menu toggle, typing effect, preloader, and form message
- js/animations.js for reveal timing, active nav behavior, and scroll progress

## Notes

- The contact form is currently frontend-only (no backend submission endpoint configured).
- Tailwind is loaded from CDN, so no build step is required.
