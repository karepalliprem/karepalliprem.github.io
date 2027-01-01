# Karepalli Prem Kumar Reddy — Personal Portfolio

A clean, modern, responsive personal portfolio website built with semantic HTML, modern CSS, and minimal vanilla JavaScript — zero frameworks, zero build steps, and ready to deploy on GitHub Pages.

## Project Structure

```text
portfolio/
├── index.html   # Semantic single-page portfolio structure
├── styles.css   # Mobile-first responsive layout + dark/light themes
├── script.js    # Theme toggle, mobile menu, scrollspy, scroll reveals, form validation
└── README.md    # Local preview and GitHub Pages deployment guide
```

## Features

- **Dark Slate & White-and-Navy Light Theme**: Defaults to dark slate, persists preference in `localStorage`.
- **Sticky Navigation & Smooth Scrolling**: Active section highlighting on desktop and an accessible mobile menu drawer.
- **Mobile-First Responsive Layout**: Adapts cleanly across phones, tablets, and desktops.
- **Subtle Animations**: Scroll-reveal transitions and card/badge hover interactions (respects `prefers-reduced-motion`).
- **Front-End Contact Form**: Client-side validation with accessible inline feedback and a pre-filled `mailto:` handoff.

## Preview Locally

### Option 1: Open directly in a browser
Double-click `index.html` (or right-click → **Open with** your browser).

### Option 2: Run a local HTTP server (recommended)
From inside the `portfolio` folder, run any one of these:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js (npx)
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Deploy for Free on GitHub Pages

1. **Create a GitHub repository**
   - Sign in to [GitHub](https://github.com/karepalliprem) and click **New repository**.
   - Name it `karepalliprem.github.io` (to publish at `https://karepalliprem.github.io`) **or** `portfolio` (to publish at `https://karepalliprem.github.io/portfolio`).
   - Keep it **Public** and click **Create repository**.

2. **Push the portfolio files**
   Open a terminal in the `portfolio` directory and run:

   ```bash
   git init
   git add index.html styles.css script.js README.md
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/karepalliprem/<your-repo-name>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **Deploy from a branch**.
   - Choose branch `main` and folder `/ (root)`, then click **Save**.
   - Wait 1–2 minutes and refresh the page to see your live portfolio URL.
