# Bhargav Tanniru | Developer Portfolio

A premium, modern, and high-performance developer portfolio showcasing software engineering projects, AI systems integration, and community initiatives. 

Designed with a sleek, minimalist aesthetic featuring custom micro-animations, interactive layouts, and full responsive support.

---

## 🚀 Technology Stack

- **Frontend Core:** React 18.2, HTML5, Vanilla CSS
- **Build System:** Vite 6.1.0 (Fully decoupled from vendor plugins)
- **Styling & Transitions:** Tailwind CSS v3, Radix UI Primitives, Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM v6
- **State Management & Caching:** TanStack React Query v5

---

## 📂 Featured Projects

### 1. Accessibility Gap Analyzer (AGA)
- **Description:** AI-powered scanning tool that automatically checks digital interfaces against WCAG 2.2 standards, generating visual severity reports and automated remediation guides.
- **Tech Stack:** Python, React, OpenAI API, Playwright, WCAG Checker

### 2. EchoSoul
- **Description:** An empathetic AI-driven companion and journaling assistant offering guided prompts, mood tracking, and a privacy-first space for mental wellness.
- **Tech Stack:** React, OpenAI API, Node.js, Supabase

### 3. NSS Web App
- **Description:** Centralized management system for NSS volunteer groups, replacing spreadsheets with active attendance logging, event dashboards, and official reports.
- **Tech Stack:** React, Firebase, Tailwind CSS, Node.js

### 4. CS Connect
- **Description:** A collaborative hub for computer science students to share source repositories, request peers for hackathon team-ups, and review academic resources.
- **Tech Stack:** React, Firebase, Tailwind CSS

### 5. Class-Notify
- **Description:** Automated scheduler parsing university timetables to deliver SMS/WhatsApp alerts for class adjustments, keeping students informed of schedule updates.
- **Tech Stack:** Python, Twilio API, Google Sheets API, Flask

### 6. Brain-Bot
- **Description:** Conversational AI educational assistant that summarizes study notes, designs custom revision quizzes, and guides student learning.
- **Tech Stack:** Python, OpenAI API, Streamlit, LangChain

---

## 🌟 Initiatives & Communities

### WizBo
An **AI Education Initiative** designed to cultivate practical AI awareness. WizBo hosts hands-on learning workshops, guides student developers with tool integrations, and encourages community-driven innovation.

---

## 🛠️ Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed.

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Local Development
To launch the hot-reloading development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173/` to view the application.

### Build and Preview
To generate a static production build:
```bash
npm run build
```
The compiled static assets will be output to the `dist/` directory.

To preview the production bundle locally:
```bash
npm run preview
```

---

## 🌐 Deployment

This application is fully static and decoupled, making it compatible with any modern hosting platform. 
- **Vercel / Netlify:** Connect the repository, set the build command to `npm run build`, and set the output directory to `dist`.
- **GitHub Pages:** Set up standard deployment workflows targetting the output files generated in `dist/`.
