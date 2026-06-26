# 🚀 Datainjai Landing Page

A premium, high-converting, responsive landing page built for the Next-Gen AI Data Automation Platform (**datainjai**). 

## 🌐 Live Production URL
* **URL:** [https://datainjai.vercel.app](https://datainjai.vercel.app)
* **Status:** `Active & Serving` (Hosted on Vercel)

---

## 🛠️ Feature Details & Constraints

### Feature 1: Performance-Isolated Pricing Switcher
* **Logic:** Computes final rates dynamically using a multi-dimensional pricing matrix configured with base values, a flat 20% annual discount multiplier, and regional tariff variables for USD ($), INR (₹), and EUR (€).
* **State Isolation:** All switches (currency dropdown, billing cycle toggle, slide throughput calculator) bypass virtual DOM reflows and modify only the targeted DOM text nodes directly. No parent component tree re-renders occur.

### Feature 2: Bento-to-Accordion Wrapper with Context Lock
* **Responsive Layout:** Displays a modern Bento Grid on desktop viewports. On viewports below `768px`, it automatically refactors into a touch-optimized Accordion list.
* **Context Lock Constraint:** Seamlessly captures the active hovered or focused card index from the desktop bento container and programmatically expands the corresponding mobile accordion panel during browser window resizing.

### Added Interactive Features
* **Live Ingestion Terminal:** A mock console logs terminal displaying live schema structures, database seeding logs, and transform performance statistics fetched from the FastAPI backend API in real-time.
* **Bandwidth & Cost Calculator:** A slider selector that lets users slide through throughput volumes (GB/hr) and parallel threads to find their recommended plan and estimated billing.
* **Modular Checkout Modals:** All CTA buttons open checkout modals (sandbox registrations, card checkouts, or sales proposal requests) with complete field formatting, loading spinners, and success animations.

---

## ⚡ Tech Stack
* **Framework:** Vanilla HTML, CSS, & JavaScript
* **Build System:** Vite (Hot Module Replacement, ultra-fast production minification)
* **Styling:** Tailwind CSS v4 (configured natively inside stylesheets using `@theme` directives)
* **Animations:** Hardware-accelerated native CSS Transitions & Animations or Web Animations API (WAAPI)
* **Fonts:** Plus Jakarta Sans & Inter (Google Fonts)

---

## 💻 Commands

### Installation
Install compiling dependencies:
```bash
npm install
```

### Run Local Development Server
Start the client server (typically on `http://localhost:5173` or fallback ports):
```bash
npm run dev
```

### Production Build
Compile static production assets to `./dist`:
```bash
npm run build
```
