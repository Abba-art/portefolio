# 🚀 Digital Portfolio - Djibrila Ibrahim (Abba)

Welcome to the repository of my interactive portfolio. This project is a **Single Page Application (SPA)** built with Angular, designed to showcase my skills as a **Full-Stack Web Developer** through an immersive, minimalist user experience.

---

## 🛠️ Tech Stack

* **Framework:** [Angular (Standalone Components)](https://angular.dev/)
* **Language:** TypeScript
* **Styling:** CSS3 / Native Animations (Custom keyframes)
* **Performance:** GPU Acceleration (`translateZ(0)`, `will-change`), RequestAnimationFrame.
* **Deployment:** [Vercel / Netlify / Firebase - *To be completed*]

---

## 💡 Technical Highlights

This portfolio is not just a static page; it integrates advanced DOM manipulation mechanics:

* **Pin-to-Scroll Logic:** Implementation of a continuous zoom effect on the "CERTIFICATIONS" text using mathematical calculations (`LERP`) and precise scroll-state management to temporarily pin the section.
* **GPU Performance:** Intensive use of hardware acceleration to prevent "stuttering" during heavy animations.
* **Responsive "Brutalist" Architecture:** Adaptive design handling complex display constraints (overflow, scrollbars) on mobile using `contain: paint layout` and `overscroll-behavior`.
* **Dynamic Scroll-Spy:** An intelligent navbar that detects the active section and smartly hides/shows itself during the zoom effect to maintain immersion.
* **Reusable Components:** Architecture based on isolated Angular components (Navbar, Projects, Certifications) ensuring maintainability and scalability.

---

## 🚀 Installation & Launch

Prerequisites: `Node.js` and `@angular/cli` installed.

1. **Clone the repository:**
```bash
git clone [YOUR_REPO_URL]
cd [FOLDER_NAME]

```


2. **Install dependencies:**
```bash
npm install

```


3. **Start the development server:**
```bash
ng serve

```


4. **Access the application:**
Open [http://localhost:4200](https://www.google.com/search?q=http://localhost:4200) in your browser.

---

## 📁 Project Structure

```text
src/app/
├── components/
│   ├── navbar/         # Navigation with Scroll Spy & Glassmorphism
│   ├── certifications/ # Zoom mechanics + Interactive List
│   ├── projects/       # 3D Parallax project grid
│   └── ui/             # Reusable components (Button, Logo, etc.)
├── assets/             # Static assets
└── styles/             # Global variables and CSS mixins

```

---

## 👨‍💻 Contact & Socials

* **Name:** Djibrila Ibrahim (Abba)
* **Role:** Full-Stack Web Developer
* **LinkedIn:** [\[Your LinkedIn Link\]](https://www.linkedin.com/in/djibril-ibrahim-1722993a4?utm_source=share_via&utm_content=profile&utm_medium=member_ios)
* **GitHub:** https://github.com/Abba-art
* **Mail:** iabba1374@gmail.com

---

## 📜 License

*This project is a personal creation. Any reproduction, even partial, is subject to authorization.*
