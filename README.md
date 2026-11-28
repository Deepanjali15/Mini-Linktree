<div align="center">

# 🔗 Mini Linktree

**A personal links page in plain HTML, CSS and JavaScript.**
No frameworks, no build step, no tracking.

![HTML5](https://img.shields.io/badge/HTML5-1e3328?style=for-the-badge&logo=html5&logoColor=e8efe9)
![CSS3](https://img.shields.io/badge/CSS3-1e3328?style=for-the-badge&logo=css3&logoColor=e8efe9)
![JavaScript](https://img.shields.io/badge/JavaScript-1e3328?style=for-the-badge&logo=javascript&logoColor=e8efe9)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-2f6f4f?style=for-the-badge&logo=github&logoColor=white)

![Dependencies](https://img.shields.io/badge/dependencies-0-2f6f4f?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-mobile_%2B_desktop-2f6f4f?style=flat-square)
![Themes](https://img.shields.io/badge/themes-light_%2B_dark-2f6f4f?style=flat-square)
![Accessibility](https://img.shields.io/badge/keyboard-focus_states-2f6f4f?style=flat-square)

[**Live site**](https://YOUR-USERNAME.github.io/web-mini-linktree/) · [Setup](#-quick-start) · [Private deploy](#-keeping-your-details-private)

</div>

---

## ✨ Features

- 👤 Profile photo (or auto-generated initials), name and short bio
- 🔗 Clear, clickable link cards with emoji icons
- 📱 Responsive layout for phones and desktops
- 🎯 Hover and keyboard-focus states on every interactive element
- 🌗 Light and dark themes, following the system with a manual toggle
- ⚙️ All content lives in one small config file, so there is no editor UI to expose

## 🗂 Project structure

```
web-mini-linktree/
├── index.html                 Page skeleton
├── style.css                  Design tokens, light + dark themes
├── script.js                  Renders the page from config, theme toggle
├── config.js                  PUBLIC sample data (committed)
├── config.local.example.js    Template for your real details
├── config.local.js            YOUR real details (git-ignored, not in repo)
└── .github/workflows/
    └── deploy.yml             Publishes to GitHub Pages
```

## 🚀 Quick start

```bash
git clone https://github.com/YOUR-USERNAME/web-mini-linktree.git
cd web-mini-linktree

# Preview with your real details (this file is git-ignored)
cp config.local.example.js config.local.js
# edit config.local.js, then open index.html in your browser
```

Edit the `CONFIG_LOCAL` object in `config.local.js`:

```js
const CONFIG_LOCAL = {
  name: "Your Name",
  bio:  "One or two lines about you.",
  photo: "",                       // image URL, or "" for initials
  links: [
    { icon: "🌐", title: "Portfolio", url: "https://example.com" }
  ]
};
```

## 🔒 Keeping your details private

This repository only ever contains the **public sample** in `config.js`.
Your real details are stored as a **GitHub Actions secret** named `SITE_CONFIG`
and injected while the site is being deployed.

| Where | What it holds |
| --- | --- |
| Repository (public) | Sample data only |
| `config.local.js` on your computer | Your real details, git-ignored |
| `SITE_CONFIG` secret | Copy of your real details, used at deploy time |
| Live website | Your real details (visitors can see these, by design) |

Full step-by-step instructions are in the PDF guide that came with this project.

## 🎨 Customizing the look

Every color is a CSS variable at the top of `style.css`:

```css
:root {
  --bg:   #eef2ec;   /* page */
  --line: #1e3328;   /* outlines */
  --fill: #1e3328;   /* hover fill */
}
```

## 🧪 Browser support

Any modern browser. Uses CSS variables, `prefers-color-scheme`, and `localStorage`
(only to remember the visitor's theme choice).

---

<div align="center">
<sub>Built with plain HTML, CSS and JavaScript.</sub>
</div>
