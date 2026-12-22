# NEXORA WASTE MANAGEMENT

AI-powered GIS smart-city waste management platform built with **React, TypeScript, Vite, Tailwind CSS, Firebase (Auth, Firestore, Storage), Express + Node.js backend, Google Gemini API (`@google/genai`), and Leaflet + OpenStreetMap**.

## Architecture

- **Frontend (`/src`)**: Light-lavender responsive SaaS web app with strict role-based routing (`citizen`, `admin`, `worker`).
- **Backend (`/server`)**: Standalone Node/Express TypeScript server that keeps `GEMINI_API_KEY` and Firebase Admin credentials completely off the browser.
- **Security Rules**:
  - `firestore.rules` — strict RBAC, schema validation, immutable field enforcement, PII isolation, and workflow transition guards.
  - `storage.rules` — image type & size limits, owner/role-restricted writes for reports, worker proofs, and CCTV evidence.

## Key Modules

1. **Authentication & RBAC (`/login`, `/register`, `/forgot-password`)**:
   - Login page is shown first when opening the site.
   - Public registration strictly creates **Citizen** accounts only.
   - Municipal Administrators and Cleaning Workers are provisioned securely via the backend CLI script (`npm run admin:bootstrap`) or Admin → Staff Setup.
2. **Citizen Portal (`/citizen`, `/citizen/report`, `/citizen/reports`)**:
   - **Camera-only reporting** via browser `MediaDevices` API (`getUserMedia`) with **zero gallery upload or file picker**.
   - GPS location permission + draggable Leaflet map pin adjustment.
   - Real Firebase Storage image upload + Cloud Firestore persistence with unique `NXR-RPT-*` IDs.
3. **Admin CCTV Monitoring & Real Gemini AI Analysis (`/admin/cctv`)**:
   - Register CCTV cameras with GPS coordinates and municipal zones.
   - Select prerecorded phone videos clearly labeled **`DEMO CCTV FEED`** (admin-only!) or a live device camera feed.
   - Real in-browser HTML5 `<video>` + offscreen `<canvas>` frame extraction at configurable intervals (`1s–15s`) and max frames.
   - Sends frames securely with Firebase ID tokens to `POST /api/cctv/analyze-frame`, where the Express backend runs **real Google Gemini API (`gemini-2.5-flash`)** detection.
   - Automatically logs detections to Firestore, uploads flagged frames to Storage, creates GIS waste alerts, and notifies admins.
4. **GIS Waste Monitoring (`/admin/gis`)**:
   - Interactive OpenStreetMap GIS dashboard with toggleable layers: Waste Reports, CCTV Cameras, Municipal Zones, and dynamic Waste Density Heatmap (`leaflet.heat`).
   - Filters by zone, source (citizen/CCTV), status, and severity, plus quick worker dispatch.
5. **Cleaning Worker & Sanitation Verification (`/worker`, `/admin/tasks`)**:
   - Workers capture **camera-only Before and After cleanup photos**.
   - Admins can run **real Gemini AI before/after comparison** (`POST /api/verify/cleanup`) and approve or request rework.

## Setup Instructions

### 1. Configure Firebase Project
1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Email/Password**, **Cloud Firestore**, and **Firebase Storage**.
3. Register a Web App in Firebase and copy its config into a root `.env` file:
   ```bash
   cp .env.example .env
   ```
   Fill in `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, and `VITE_FIREBASE_APP_ID`.
4. Deploy Firestore rules, indexes, and Storage rules:
   ```bash
   npx -y firebase-tools@latest login
   npx -y firebase-tools@latest use <YOUR_PROJECT_ID>
   npx -y firebase-tools@latest deploy --only firestore:rules,firestore:indexes,storage
   ```

### 2. Configure Secure Express Backend & Gemini API
1. Generate a Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).
2. Download a Firebase Admin service account JSON key from **Firebase Console → Project Settings → Service Accounts**.
3. Copy `server/.env.example` to `server/.env` and configure:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL=gemini-2.5-flash`
   - `FIREBASE_SERVICE_ACCOUNT_PATH` (or individual `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`)
   - `ADMIN_BOOTSTRAP_SECRET` (optional 16+ char secret if using the HTTP bootstrap endpoint)

### 3. Install Dependencies (already done in this workspace)
```bash
npm install
npm --prefix server install
```

### 4. Bootstrap the First Municipal Administrator
Public users cannot register themselves as administrators. Run:
```bash
npm run admin:bootstrap
```
Follow the prompts to create your first Municipal Administrator account with verified Firebase Auth custom claims (`role: 'admin'`).

### 5. Run Both Backend & Frontend
Open two terminals:
```bash
# Terminal 1 — Secure Express + Gemini API backend (http://localhost:4000)
npm run server:dev

# Terminal 2 — React + Vite frontend (http://localhost:5173)
npm run dev
```

> **Mobile Camera & GPS Note**: Modern Android Chrome and iOS Safari allow `getUserMedia` camera capture and Geolocation on `http://localhost` and any **HTTPS** origin. To test directly on a phone over your network, expose port `5173` over HTTPS (e.g., Cloudflare Tunnel, ngrok, or Vite HTTPS plugin).

## Production Builds
```bash
npm run typecheck
npm run build
npm run server:build
```
