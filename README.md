# Zaki Luqmansyah — Personal Website

> Personal portfolio website to showcase data dashboard projects. Built with plain HTML, CSS, and vanilla JavaScript — no framework, no build step.

🌿 **Live demo:** _(tambahkan URL Vercel-mu di sini)_

---

## ✨ Features

- **Earth-tone design** — soft blurred gradient background with solid content cards
- **Typing bio animation** — looping typewriter effect on the home section
- **Data rain** — subtle falling data characters (canvas) on the left of the hero
- **Animated sticky navbar** — sliding underline that tracks the active section on scroll
- **Parallax cover** — the hero stays fixed while later sections scroll over it
- **Infinite marquee** — two rows of dashboard preview cards scrolling left & right
- **Contact section** — email link and CV download button
- **Fully responsive** — mobile hamburger menu and single-column layouts

## 🛠 Tech Stack

| Layer | Tool |
|-------|------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, flexbox, grid, keyframes) |
| Behavior | Vanilla JavaScript (IntersectionObserver → scroll-spy, canvas, typewriter) |
| Fonts | Fraunces (headings) + Inter (body) via Google Fonts |

No dependencies, no bundler — just open `index.html`.

## 📁 Project Structure

```
website-pribadi/
├── index.html          # All page markup
├── css/
│   └── style.css      # All styling & animations
├── js/
│   └── script.js      # Nav, scroll-spy, typewriter, data rain
├── assets/
│   ├── profil.png     # Profile photo (transparent PNG recommended)
│   └── cv.pdf         # CV for the download button
└── README.md
```

## 🚀 Deployment

### Vercel (recommended)
- **Drag & drop** the `website-pribadi` folder onto [vercel.com/new](https://vercel.com/new), or
- Use the CLI:
  ```bash
  cd website-pribadi
  vercel
  vercel --prod
  ```
Vercel auto-detects it as a static site — zero configuration.

### GitHub Pages (alternative)
Push the folder to a GitHub repo, then enable **Settings → Pages** using the `main` branch at `/ (root)`.

> All asset and CSS paths are relative, so it works on both Vercel and GitHub Pages project pages.

## 📄 License

Free to use, modify, and redistribute. Attribution appreciated but not required.
