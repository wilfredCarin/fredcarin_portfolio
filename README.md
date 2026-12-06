# Wilfred John Carin | Portfolio

A personal portfolio website with a JoJo's Bizarre Adventure theme, built with React and Vite. It introduces me, shows my projects and certificates, and lets visitors view or download my resume.

**Live site:** https://freddyjohn.vercel.app

## Short description

I'm a fourth-year BS Information Technology student at Cebu Institute of Technology – University, aiming to become a backend developer, software developer, or network administrator. This portfolio collects my projects, skills, certifications, and contact details in one place, styled like a manga page.

**What's on the site**
- **Home:** introduction, social links, stats, and buttons to view or download my CV
- **About Me:** profile, a "Stand stats" chart, and skill cards grouped by area
- **Contact Me:** email, phone, LinkedIn, GitHub, Instagram, and TikTok
- **Projects:** PawPaw Dungeon Adventure, Edify, ClariTasks, and PayWEAC, each with a screenshot gallery
- **Credentials:** education and certificates, with click-to-enlarge images
- Hover animations, a resume preview window, and a responsive layout for phones and desktops

## Technologies used

- React (JavaScript, JSX)
- Vite (build tool and dev server)
- Plain CSS (custom styles, no UI framework)
- Google Fonts (Dela Gothic One, Zen Kaku Gothic New, Permanent Marker)
- Oxlint (linting)
- Git and GitHub (version control)
- Vercel (hosting and deployment)

## Setup instructions

**Requirements:** Node.js 20.19 or newer (the LTS version is recommended) and Git.

1. Clone the repository:
   ```bash
   git clone https://github.com/wilfredCarin/fredcarin_portfolio.git
   cd fredcarin_portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the link it prints in your browser (usually `http://localhost:5173/`).

**Build for production**
```bash
npm run build
npm run preview
```
The production files are created in the `dist` folder.

## Project structure

```
├── public/
│   ├── certificates/   certificate images
│   ├── projects/       project screenshots
│   └── resume.pdf      resume used by the View CV and Download CV buttons
├── src/
│   ├── App.jsx         page content, data, and components
│   ├── index.css       all styles
│   └── main.jsx        app entry point
├── index.html
└── package.json
```

## Screenshots

<!--
Optional: take a screenshot of the live site, save it in a "screenshots" folder
(for example screenshots/home.png), then remove this comment and add:

![Home page](screenshots/home.png)
-->

## Author

**Wilfred John R. Carin**
- GitHub: https://github.com/wilfredCarin
- LinkedIn: https://www.linkedin.com/in/wilfred-john-carin-68a671207
- Email: wilfredcarin@gmail.com