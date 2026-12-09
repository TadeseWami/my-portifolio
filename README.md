# Tadese - Full Stack Developer Portfolio

A modern, high-performance portfolio website for **Tadese**, built with **React**, **Vite**, **Tailwind CSS**, and **Node.js Express**, inspired by the visual design and layout created in Canva.

---

## 🚀 Quick Start in VS Code

### 1. Open in VS Code
Open your terminal in VS Code (or run in cmd/powershell):
```bash
cd "C:\Users\Administrator\.gemini\antigravity\scratch\tadese-portfolio"
code .
```

### 2. Install Dependencies
Run from the root folder:
```bash
npm run install:all
```
*(Or install in both folders separately: `cd server && npm install` and `cd ../client && npm install`)*

### 3. Run Development Servers
To start both the **React Frontend** (http://localhost:5173) and the **Node.js Express Backend** (http://localhost:5000) concurrently:
```bash
npm run dev
```

---

## 📁 Project Architecture

```
tadese-portfolio/
├── client/                     # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Responsive sticky navigation bar with mobile drawer
│   │   │   ├── Hero.jsx        # Value proposition, availability badge & CTA
│   │   │   ├── About.jsx       # Bio & interactive developer JSON terminal card
│   │   │   ├── Skills.jsx      # Frontend, Backend, DevOps, Database skill cards
│   │   │   ├── Projects.jsx    # Flagship projects (BunaLens AI, Distributed Systems)
│   │   │   ├── Experience.jsx  # Career timeline & achievements
│   │   │   ├── Contact.jsx     # Live contact form wired to Express API
│   │   │   └── Footer.jsx      # Social links and copyright
│   │   ├── App.jsx             # Main layout
│   │   ├── main.jsx            # React root mount
│   │   └── index.css           # Tailwind CSS directives
│   ├── vite.config.js          # Vite config with /api proxy to Express
│   └── tailwind.config.js      # Custom theme & brand color extensions
│
├── server/                     # Node.js + Express Backend
│   ├── server.js               # REST API (/api/health, /api/profile, /api/contact)
│   ├── .env                    # Environment variables (PORT, etc.)
│   └── package.json
│
├── package.json                # Root package orchestrating client & server
└── README.md                   # Documentation & setup guide
```

---

## 🔌 Backend API Endpoints

- `GET /api/health`: Health status check.
- `GET /api/profile`: Returns developer profile metadata.
- `POST /api/contact`: Receives contact form submissions with validation:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "subject": "Collaboration",
    "message": "Let's connect!"
  }
  ```
- `GET /api/messages`: Retrieve received messages (for testing/admin).
