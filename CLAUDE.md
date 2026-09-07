# CLAUDE.md — Abnieh Rahbord Sakht Iranian

This project contains the responsive static front-end website for **Abnieh Rahbord Sakht Iranian (ابنیه راهبرد ساخت ایرانیان)**, official dealer of K+ (formerly Knauf) in Iran.

## Quick Start
* **Install dependencies:** `npm install`
* **Run development server:** `npm run dev` (starts local server, usually at `http://localhost:5173`)
* **Build for production:** `npm run build` (outputs compiled site to `dist/`)
* **Preview production build:** `npm run preview`

## Project Structure
* **`index.html`** — Responsive Home Page (Hero, quick stats, services overview, Knauf systems showcase)
* **`about.html`** — Company history, partners, areas of activity, official Knauf representation info
* **`services.html`** — Services index (consultation, supply, engineering, quality control)
* **`service-details.html`** — Technical detail layout for services
* **`systems.html`** — Knauf systems overview (partitions, lining, ceilings)
* **`system-details.html`** — Detailed technical specs table and related products for a Knauf system
* **`products.html`** — Product catalog with live search, category chips, and dynamic card generation
* **`product-details.html`** — Single product detail view (specs table, technical downloads, interactive gallery, and related items)
* **`products-data.js`** — Central dataset containing technical specifications, standard dimensions, badges, and galleries for K+ drywall products
* **`projects.html`** — Showcase of national projects with live multi-category filters, search, and quick preview modal
* **`project-details.html`** — Dedicated single project detail view with interactive gallery, fullscreen lightbox, technical structure breakdown, and specs table
* **`projects-data.js`** — Central dataset containing technical specifications, clients, areas, and photo galleries for all national projects
* **`contact.html`** — Fully responsive contact details (office address, telephone, email) and request submission form
* **`logo.svg`** — Custom vector company logo
* **`vite.config.js`** — Vite configuration for multi-page static compilation

## Technical Stack & Guidelines
* **Core:** Semantic HTML5 and Vanilla Javascript (DOM events, mobile drawer toggle)
* **Styling:** Tailwind CSS loaded via modern compilation CDN. Responsive layouts default to dynamic grid configurations (`grid-cols-1 lg:grid-cols-12`).
* **Design & Alignment:** Strictly adheres to Right-to-Left (RTL) flow for Persian content. Body text uses Vazirmatn font with a 1.8x line-height for optimal Persian legibility.
* **Information Quality:** Official contact details are unified:
  * Address: `تهران، خیابان سید خندان، خیابان ابوذر غفاری جنوبی، ساختمان سپهر، پلاک ۱۹، طبقه ۴، واحد ۱۱`
  * Phone numbers: `۰۲۱-۲۶۷۰۲۱۱۵` and `۰۲۱-۲۶۷۰۲۱۱۴`
  * Email: `info@abniehrahbord.com`
