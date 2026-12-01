# 🧭 HACKATLAS

### *Every hackathon idea deserves a place to grow.*

A centralized platform for discovering, exploring, evaluating, and organizing hackathon projects — making innovation easier to navigate and technology easier to understand.

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/) [![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/) [![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![Zustand](https://img.shields.io/badge/State-Zustand-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/) [![CSS3](https://img.shields.io/badge/Styling-CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

[**🧭 EXPLORE HACKATLAS — LIVE DEMO**](#) | [**📜 VIEW SOURCE CODE**](https://github.com/hindhuja-712/hackAltas)

---

## 🌍 01 — Navigate the World of Innovation

**HackAtlas** is a web-based platform designed to bring hackathon projects together in one organized and searchable ecosystem.

Hackathon projects are often scattered across repositories, presentations, documentation, and different platforms. Finding relevant projects, understanding their technology stacks, and evaluating their development progress can become challenging.

HackAtlas aims to solve this problem by providing a centralized space where users can explore projects, discover technologies, review supporting evidence, and understand project maturity.

The vision is simple:

**Turn scattered hackathon projects into a structured, searchable, and meaningful innovation ecosystem.**

## 🗺️ 02 — Explore the Features

- 🔍 **Project Discovery** — Explore hackathon projects through a centralized project repository.
- 🧩 **Technology Taxonomy** — Organize and categorize technologies using a structured technology classification system.
- 🏷️ **Technology Identification** — Associate projects with relevant technologies and technology categories.
- 📊 **Project Maturity Assessment** — Evaluate project development stages based on implementation, workflow functionality, testing, and deployment verification.
- 📁 **Evidence Management** — Associate supporting evidence with projects to improve transparency and credibility.
- 🔎 **Project Analysis** — Inspect project information, technology details, and development progress.
- 📝 **Project Submission** — Add project information to the platform.
- 💾 **State Management** — Manage application data using Zustand with persistent browser storage.

*HackAtlas is designed to make project discovery more structured and project evaluation more meaningful.*

## 🧪 03 — The Technology Behind the Atlas

| Technology | Role in the Project |
|---|---|
| React.js | Component-based user interface |
| JavaScript | Application logic and functionality |
| Vite | Development server and production build |
| CSS3 | Styling and responsive interface |
| Zustand | Global application state management |
| Zustand Persist | Persistent state using browser localStorage |
| Git | Version control |
| GitHub | Source code hosting |

## 🧭 04 — The Architecture Map

The application follows a modular structure that separates UI components, pages, data, and state management.

```text
HACKATLAS
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   │
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   └── shared.jsx
│   │
│   ├── data/
│   │   ├── seed.js
│   │   └── taxonomy.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Explore.jsx
│   │   ├── Explore.css
│   │   ├── Analyze.jsx
│   │   ├── Analyze.css
│   │   ├── ProjectDetail.jsx
│   │   ├── ProjectDetail.css
│   │   ├── SubmitProject.jsx
│   │   ├── SubmitProject.css
│   │   ├── Taxonomy.jsx
│   │   └── Taxonomy.css
│   │
│   ├── store/
│   │   └── useStore.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🛠️ 05 — Open the Developer's Workspace

Want to explore the source code or run HackAtlas locally? Follow these steps.

### Prerequisites

- Node.js
- npm
- Git

### Step 1 — Clone the repository

```bash
git clone https://github.com/hindhuja-712/hackAltas.git
```

### Step 2 — Navigate to the project directory

```bash
cd hackAltas
```

### Step 3 — Install dependencies

```bash
npm install
```

### Step 4 — Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Step 5 — Build for production

```bash
npm run build
```

### Step 6 — Preview the production build

```bash
npm run preview
```

## 📈 06 — Understanding Project Maturity

One of HackAtlas's important capabilities is its project maturity assessment.

Projects can be classified into different development stages based on their implementation and validation status.

| Maturity Level | Meaning |
|---|---|
| 💡 IDEA | Project is still at the conceptual stage |
| 🧪 PROTOTYPE | Initial implementation exists, but core functionality or testing is incomplete |
| ⚙️ WORKING | Core workflow works and testing has been completed |
| 🚀 DEPLOYED | Project has passed testing and deployment has been verified |

The assessment considers:

- Implementation progress.
- Core workflow functionality.
- Testing status.
- Deployment verification.

This provides a structured way to understand how far a project has progressed.

## 🎯 07 — What This Project Explores

HackAtlas provides practical experience in:

- Building modular React applications.
- Designing reusable UI components.
- Managing application state with Zustand.
- Persisting application data using localStorage.
- Organizing technology taxonomies.
- Implementing project maturity assessment logic.
- Managing project and evidence data.
- Using Git and GitHub for collaborative development.
- Building and running applications with Vite.

## 🔭 08 — The Next Chapter

Potential future enhancements include:

- 🤖 Automated technology-stack detection.
- 🔗 GitHub repository integration.
- 🧠 AI-assisted project analysis.
- 📊 Advanced project analytics and comparison.
- 👥 User authentication and role-based access.
- ☁️ Cloud database integration.
- 🏆 Hackathon participation and achievement tracking.
- 🔍 Advanced filtering and recommendation systems.

*These are planned possibilities, not claims that all features are currently implemented.*

## 🚀 09 — Explore HackAtlas

**Discover projects. Understand technologies. Track innovation.**

[**🧭 EXPLORE HACKATLAS**](https://github.com/hindhuja-712/hackAltas)

[View the source code on GitHub](https://github.com/hindhuja-712/hackAltas)

---

## 👩‍💻 The People Behind the Project

**Hindhuja G. | Moneeshkumar V. | Santhosh R.**

Bannari Amman Institute of Technology

This project represents an exploration of modern web development, structured technology classification, and automated project evaluation — bringing hackathon innovation into one organized ecosystem.

---

*✨ Built with curiosity, consistency, and a vision to make innovation easier to discover.*

**HackAtlas — Where Ideas Find Their Direction. 🧭**
