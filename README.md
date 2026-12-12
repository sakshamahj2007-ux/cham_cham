# 🎂 Happy 19th Birthday, ChamCham! — Interactive Celebration Page

A single-file, mobile-first interactive birthday web experience built for **ChamCham's 19th Birthday**. Designed with zero external framework dependencies, it combines a CSS 3D sliceable birthday cake, Web Audio celebration chimes, a fullscreen HTML5 Canvas fireworks engine, a touch-swipe photo lightbox, and a responsive video gallery.

---

## ✨ Key Features

- **Interactive 3D Birthday Cake (`#cake`)**
  - Layered 3D sponge cake with dripping cream frosting, sprinkles, a glowing golden **`19`** topper, and animated flickering candles.
  - Clicking **Cut the Cake** (or tapping directly on the cake) triggers a 3D knife-slicing animation, splits the cake halves to reveal the inner layers, blows out the candles with rising smoke, plays a synthesized Web Audio birthday melody, and launches fireworks + confetti.
  - Includes a **Replay** button to relight the candles and slice again.
- **Fullscreen Fireworks & Confetti Engine**
  - High-DPI (`devicePixelRatio`-scaled) 2D Canvas fireworks salvo paired with multi-color confetti bursts triggered from the hero buttons, cake slice, or mobile dock.
- **Squad Special Wish Card (`#special-wish`)**
  - Highlighted tribute card featuring custom notes from the squad.
- **The Memory Lane Gallery (`#memories`)**
  - Responsive grid (3 columns on desktop, 2 columns on mobile) with automatic styled fallback placeholders if local images are missing.
  - **Fullscreen Swipe Lightbox:** Tap any photo to inspect it fullscreen; supports touch swipe left/right, swipe-down to close, arrow buttons, and keyboard navigation (`←`, `→`, `Esc`).
- **Chaos Caught on Camera (`#videos`)**
  - Mobile-friendly HTML5 video cards with `playsinline` support and custom poster graphics.
- **Mobile-First Optimization**
  - Collapsible sticky navigation drawer (`☰`), safe-area insets (`env(safe-area-inset-*)`) for notched phones, responsive 3D cake scaling down to `320px` screens, and a thumb-friendly floating bottom quick-action dock.

---

## 📁 Recommended Folder Structure

Place your personal photos and videos in the **same folder** as `chamcham-19th-birthday.html` using the filenames below:

```text
chamcham-19th-birthday/
├── chamcham-19th-birthday.html   # Main self-contained webpage
├── CHAMCHAM_README.md            # Project documentation
├── photo1.jpg                    # Memory 1: Day One Brothers
├── photo2.jpg                    # Memory 2: The Full Squad
├── photo3.jpg                    # Memory 3: Late Night Vibes
├── photo4.jpg                    # Memory 4: Legendary Food Runs
├── photo5.jpg                    # Memory 5: Unfiltered Smiles
├── photo6.jpg                    # Memory 6: Campus Chronicles
├── video1.mp4                    # Clip 01: Main character energy
└── video2.mp4                    # Clip 02: Behind-the-scenes chaos
```

> **Note:** If any `photo*.jpg` file is not yet added, the page automatically displays a themed placeholder card so the layout never breaks.

---

## 🚀 How to Run & Share

### 1. Run Locally
1. Save `chamcham-19th-birthday.html` and your media files into one folder.
2. Double-click `chamcham-19th-birthday.html` to open it in Chrome, Safari, Edge, or Firefox.
3. To test mobile view in desktop Chrome/Edge, press `F12` → click the **Toggle Device Toolbar** icon (`Ctrl + Shift + M`).

### 2. Host Online (Free & Fast)
To share a live link in your WhatsApp/Instagram group chat:
- **Netlify Drop:** Drag and drop the entire `chamcham-19th-birthday/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) (rename `chamcham-19th-birthday.html` to `index.html` first).
- **GitHub Pages / Vercel:** Push the folder to a GitHub repository with `chamcham-19th-birthday.html` renamed to `index.html` and enable Pages/Deployment.

---

## 🎨 Quick Customization Guide

All styles, layout, and interactivity live inside `chamcham-19th-birthday.html`:

- **Theme Colors:** Edit the CSS variables at the top of `<style>` (`--bg`, `--blue`, `--gold`, `--rose`).
- **Hero & Squad Note:** Update the text inside `#home` and `.special-wish-card`.
- **Gallery Captions & Framing:** Edit the `<span>` captions inside `#memories`. Add or remove `class="top"` on `<img>` tags to adjust vertical face framing (`object-position: center top`).
- **Video Posters & Clips:** Update the `<source src="...">` and `poster="..."` attributes inside `#videos`.

---

## 🛠️ Tech Stack

- **HTML5** (Semantic sections, `<canvas>`, `<video>`, ARIA accessibility attributes)
- **CSS3** (Custom properties, CSS Grid & Flexbox, 3D transforms & keyframe animations, `dvh`/`svh` mobile viewport units)
- **Vanilla JavaScript** (2D Canvas particle physics, Web Audio API synthesizer, touch gesture detection, DOM confetti engine)
