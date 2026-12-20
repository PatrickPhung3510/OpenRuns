# Openruns: Pickup Sports Finder

A web app for finding, hosting, and joining local pickup sports games. Built with a 4-person team for INFO 340 (Client-Side Development) at the University of Washington.

**Live site:** [https://pickup-sports-finder.web.app/](https://pickup-sports-finder.web.app/)

![Home page screenshot](screenshot/home.png)
![Edit profile page screenshot](screenshot/profile.png)
![Join a game screenshot](screenshot/joinGame.png)

## Features
- Browse games on an interactive map and filter by sport
- Sign up, log in, and stay logged in across refreshes
- Create and edit a profile with sports, skill levels, and social tags
- Host a game by entering a park and ZIP code, which is placed on the map
- Request to join a game, and host approval of join requests
- A match message comparing each game to your profile

## Tech stack
React, Vite, React Router, Firebase (Authentication, Realtime Database, Hosting), MapLibre GL

## My contributions
- Set up the React and Vite project, routing, and shared layout (navbar and footer)
- Firebase Authentication: sign-up, login, logout, and persistent sessions
- Profile persistence: reading and writing user profiles in Realtime Database
- Route protection for profile, my games, and create game pages
- Converted the static HTML pages into reusable, data-driven components, and organized the CSS by page

## Team
Mateo Villalobos, Patrick Phung, Randy Xia, Simon Di. Teammates built the map, the join-request flow, and the game storage and location lookup.

## Running locally
```bash
npm install
npm run dev
```
Add your own Firebase config in `src/firebase.js`.

## Credits
Grid paper texture from Magnific. Favicon from The Noun Project. Blank profile picture from Pixabay.
