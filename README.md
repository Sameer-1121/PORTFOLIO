<div align="center">

# SAMEER // PORTFOLIO

**A Valorant-inspired personal portfolio, built full-stack with React, Tailwind CSS and Express.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)

</div>

---

## About

This is my personal portfolio, designed like an agent-select screen from a tactical shooter: dark navy and red palette, angular cut-corner cards, condensed type and a lot of motion. The frontend is a component-based React app, and a small Express backend serves my projects and receives messages from the contact form.

<!-- Add screenshots here later, for example: ![Hero](docs/hero.png) -->

## Features

- **Agent Select profile card** with my character art, role and details
- **Interactive ability tabs (C / Q / E / X)** for skills, with animated panels, skill chips and "ult points"
- **Missions section** that loads projects from the backend API
- **Contact form** with server-side validation, loading spinner and success state
- **Custom loading screen** with progress bar that waits for fonts and the hero image, then splits open
- **Animated buttons** with hover sweep, press effect and click ripple
- **Smart navbar** that shrinks on scroll and highlights the section you are viewing
- **Responsive layout** and `prefers-reduced-motion` support

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Backend | Node.js, Express, CORS |
| Data | JSON files (`projects.json`, `messages.json`) |
| Fonts | Barlow and Barlow Condensed (Google Fonts) |

## Project Structure

```
PORTFOLIO/
├── client/                      React + Vite + Tailwind frontend
│   ├── index.html
│   ├── vite.config.js           Tailwind plugin and /api proxy
│   ├── public/                  agent.png, agent.cutout.png
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── config.js            API URL and social links
│       ├── index.css            Theme colors, fonts, animations
│       └── components/
│           ├── Loader.jsx
│           ├── Navbar.jsx
│           ├── Hero.jsx
│           ├── AgentPortrait.jsx
│           ├── Agent.jsx
│           ├── Missions.jsx
│           ├── ProjectCard.jsx
│           ├── Contact.jsx
│           ├── Button.jsx
│           ├── SectionHead.jsx
│           └── Footer.jsx
└── server/                      Express backend
    ├── index.js
    └── data/
        └── projects.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Sameer-1121/PORTFOLIO.git
cd PORTFOLIO
```

### 2. Start the backend

```bash
cd server
npm install
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. In development, Vite proxies `/api` requests to the backend automatically.

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/projects` | Returns all projects from `server/data/projects.json` |
| `POST` | `/api/contact` | Validates and saves a message to `server/data/messages.json` |

**`POST /api/contact` body**

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "message": "Hello!"
}
```

Returns `201` on success or `400` with an error message if validation fails.

## Customization

| What to change | Where |
|---|---|
| Projects (missions) | `server/data/projects.json` |
| Skills, bio, ability text | `client/src/components/Agent.jsx` |
| GitHub, LinkedIn, email, resume links | `client/src/config.js` |
| Colors and fonts | `@theme` block in `client/src/index.css` |
| Character images | `client/public/agent.png` and `agent.cutout.png` |

## Deployment

1. **Backend** (for example Render or Railway): deploy the `server` folder and set the environment variable `CLIENT_URL` to your frontend URL.
2. **Frontend** (for example Vercel or Netlify): deploy the `client` folder with the build command `npm run build` and output directory `dist`. Set `VITE_API_URL` to your backend URL.

> **Note:** On most free hosting plans the file system is not permanent, so messages saved in `messages.json` can be lost on restart. For permanent storage, move to a database.

## Roadmap

- [ ] Store contact messages in a database (MongoDB)
- [ ] Email notification when someone sends a message
- [ ] More projects and case-study pages
- [ ] Dedicated mobile layout for the hero character

## Author

**Sameer**, B.Tech Computer Science student.

- GitHub: [@Sameer-1121](https://github.com/Sameer-1121)

## Disclaimer

This is a fan-inspired design. It is not affiliated with, endorsed by, or connected to Riot Games or VALORANT. All VALORANT trademarks belong to Riot Games, Inc.
