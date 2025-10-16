# Combined Instructions — Assignment A (UPI Payment) and Assignment B (Vibecoding)

This document explains how to set up, run, and test both projects contained in this workspace on Windows (PowerShell). It combines the original README guidance and the exact npm scripts present in each project.

Paths used in examples below (adjust if you moved the workspace):
- Assignment A root: `c:\Users\sk\Desktop\Intership\Assignment A`
- Assignment B root: `c:\Users\sk\Desktop\Intership\Assignment B\assignment-b`

---

## Prerequisites
- Node.js 18+ (recommended) and npm installed and available on PATH
- Git (optional)
- A modern browser (Chrome, Edge, Firefox)

If you need to check Node and npm versions in PowerShell:

```powershell
node -v
npm -v
```

---

## Assignment A — UPI Payment Simulation

Summary: A fullstack demo with a Vite + React frontend and a Node/Express TypeScript backend that simulates a UPI payment flow.

Locations:
- Frontend: `Assignment A/frontend`
- Backend: `Assignment A/backend`

1) Prepare environment files (first time only)

```powershell
# run from Assignment A folder
cd "c:\Users\sk\Desktop\Intership\Assignment A"
Copy-Item .\frontend\.env.example .\frontend\.env -Force
Copy-Item .\backend\.env.example .\backend\.env -Force
```

2) Install dependencies

```powershell
# install frontend
cd .\frontend; npm install; cd ..
# install backend
cd .\backend; npm install; cd ..
```

3) Start the backend (dev)

```powershell
# starts nodemon + ts-node, backend listens on port 4000 by default
cd .\backend
npm run dev
```

4) Start the frontend (dev)

Open a new PowerShell window/tab and run:

```powershell
cd "c:\Users\sk\Desktop\Intership\Assignment A\frontend"
npm run dev
```

The frontend Vite server should start on http://localhost:5173 by default.

How to test the flow (manual):
- Open: http://localhost:5173
- On the Order Summary page click "Pay via UPI". You should be taken to the Status page with a "Waiting for confirmation…" message.
- Click "Confirm Payment" to call the backend `POST /api/confirm-payment`. Backend randomly returns success or failure and prints logs to the backend terminal.
- Optional: The app may simulate an automatic SMS success after a few seconds (if configured/matching rules).

Expected output:
- Frontend shows product details and amount formatted like `₹<amount>`.
- Status page shows a Waiting badge, then either Success (green) or Failed (red) after confirmation.
- Backend logs show incoming confirm requests and `SUCCESS`/`FAILED` with a reference ID.

Troubleshooting:
- If Vite reports port conflicts, either stop the conflicting process or run the dev server with a different port: `npm run dev -- --port 5174`.
- If backend fails to compile, ensure TypeScript version is installed and Node is >= 18.

---

## Assignment B — Vibecoding Mood Music (Next.js App)

Summary: A local-first Next.js app that generates procedural music and animated visuals based on mood input.

Location:
- `Assignment B/assignment-b`

Quick start (dev):

```powershell
cd "c:\Users\sk\Desktop\Intership\Assignment B\assignment-b"
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Build & start (production):

```powershell
cd "c:\Users\sk\Desktop\Intership\Assignment B\assignment-b"
npm run build
npm start
```

Notes and testing:
- Audio playback requires user interaction (click the Play button) due to browser autoplay policies.
- Try typing a mood (text or emoji) and pressing Play — you should hear procedural audio and see animated visuals.
- Expected: The UI reflects the detected mood and the audio pattern changes per mood.

Troubleshooting:
- Next dev server defaults to port 3000. If it's occupied, start with `PORT=3001 npm run dev` (PowerShell: `$env:PORT=3001; npm run dev`).

---

## Combined workflow tips

- You can run both Assignment A frontend (5173) and Assignment B dev server (3000) simultaneously — they use different ports.
- If you want to run both backend and frontends concurrently, open separate PowerShell tabs (Windows Terminal or multiple PowerShell windows).

## Quick checklist
- [ ] Node.js and npm installed
- [ ] Run `npm install` in each project folder
- [ ] Start backend: `Assignment A/backend` -> `npm run dev`
- [ ] Start frontend: `Assignment A/frontend` -> `npm run dev`
- [ ] Start Assignment B app: `Assignment B/assignment-b` -> `npm run dev`

---

## Where to find more details
- Assignment A frontend/backend: See `Assignment A/README.md` for implementation details about the UPI flow and expected UI states.
- Assignment B: See `Assignment B/assignment-b/README.md` for design notes and deployment instructions.

---

If you'd like, I can also:
- Add small convenience scripts at the workspace root to start both Assignment A frontend+backend with a single command.
- Create PowerShell .ps1 helper scripts to open multiple terminals and run the servers.

