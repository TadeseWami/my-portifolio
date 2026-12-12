# Tadese | Full-Stack Software Developer

**Live Portfolio:** https://my-portifolio-bkc6.onrender.com

Hello! I'm Tadese, a Software Engineering student and Full-Stack Developer interested in building useful applications and solving real-world problems through technology.

This repository contains the source code for my personal portfolio, where I showcase my technical skills, projects, and experience.

## About Me

I enjoy developing web applications, working with backend systems, designing user interfaces, and learning new technologies.

My interests include:
- Full-Stack Web Development
- Backend Development
- Database Management
- Artificial Intelligence and Machine Learning
- Mobile Application Development

## Technical Skills

**Frontend:** HTML, CSS, JavaScript, React.js, Tailwind CSS

**Backend:** Node.js, Express.js, REST APIs

**Database:** MongoDB

**Programming Languages:** JavaScript, Java, Python

**Tools:** Git, GitHub, VS Code, Postman

**Currently Learning:** TypeScript, NestJS, Flutter, AI/ML

## Projects

### BunaLens
A coffee traceability and quality information platform that connects coffee production, quality information, and buyers through digital technology.

### HouseRent
A property rental platform that helps landlords manage properties and tenants find available houses.

### Food Delivery System
A food ordering and delivery application that connects customers with restaurants.

### QuickShow
A movie discovery and booking application that allows users to browse movies and manage ticket bookings.

## Portfolio Features

- Personal introduction and developer profile
- Technical skills showcase
- Featured software projects
- Experience section
- Contact form connected to the backend
- Responsive design for mobile and desktop

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- Nodemailer

**Tools**
- Git and GitHub
- VS Code
- Render

## Project Structure

```text
tadese-portfolio/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md
```

## Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/TadeseWami/my-portifolio.git
```

**2. Navigate to the project**

```bash
cd my-portifolio
```

**3. Install dependencies**

```bash
npm run install:all
```

**4. Configure environment variables**

Create a `.env` file inside the `server` directory and add the environment variables required by the backend.

Never upload your actual `.env` file or private credentials to GitHub.

**5. Start the application**

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Backend API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/profile` | Retrieve profile information |
| POST | `/api/contact` | Submit contact messages |
| GET | `/api/messages` | Retrieve contact messages (should be protected) |

## Deployment

The portfolio is deployed using Render.

Live Website: https://my-portifolio-bkc6.onrender.com

## Contact

GitHub: https://github.com/TadeseWami

I'm interested in software development opportunities, internships, freelance projects, and collaborating with other developers.

Thank you for visiting my repository!
