# Session History - Vivek's Resume App

## 29 January 2026

### Initial Request
- User requested a modern, secure, mobile-friendly resume website.
- Requirement for Dark/Light mode, multi-section layout (Skills, Experience, Certifications, Appreciations).
- Implementation in JavaScript (React/TypeScript used for better type safety and security).
- Hosting via Docker.

### Actions Taken
1.  **Project Initialization:** Scaffolded a Vite + React + TypeScript project.
2.  **Styling Setup:** Integrated Tailwind CSS with a custom theme (Shadcn-like variables for clean Dark/Light mode).
3.  **Asset Management:** Organized images and appreciation files into `public/images`.
4.  **Data Structuring:** Created `src/data/resume.ts` with comprehensive data extracted from the provided resume text and appreciation files.
5.  **Component Development:**
    *   `Navbar`: Responsive navigation with theme toggle.
    *   `Hero`: Dynamic intro with profile photo and social links.
    *   `Experience`: Vertical timeline with automatic logo fetching via Clearbit API.
    *   `Skills`: Categorized skill tags with interactive hover effects.
    *   `Gallery`: Masonry grid for appreciations and certification badges.
    *   `Footer`: Contact info and social links.
6.  **Security Measures:** Built as a 100% static site to eliminate backend vulnerabilities.
7.  **Containerization:** Created a multi-stage Dockerfile for optimized production hosting.
8.  **Documentation:** Created technical documentation and session history.

### Outcome
A fully functional, polished, and professional resume website ready for deployment.

## 30 January 2026

### v1.0.0 Release (Stable)
- **Dynamic Resume PDF:** Implemented a system to update the resume PDF without rebuilding the application.
- **Security Hardening:** Ensured volume mounts are read-only (`:ro`).
- **Tagging:** Published `v1.0.0` to Docker Hub and GitHub.

### v2.0.0 "White-Label" Transformation
- **Architecture Refactor:** Decoupled the "Engine" from the "Data".
- **Hybrid Data Model:**
    - `src/data/resume.ts`: Compiled text content.
    - `user-data/`: Runtime assets (PDF, Avatar).
- **Configuration:** Added `src/config.ts` for app-wide settings and dynamic PDF filename generation.
- **Documentation:** Created `SETUP.md` for new users.
- **Release:** Published `v2.0.0` to Docker Hub and GitHub.

### ⚠️ How to Revert to v1.0.0
If the v2 update causes issues, you can roll back to the stable v1 release using Docker.

1.  **Edit `docker-compose.yml`**:
    Change the image tag:
    ```yaml
    image: vivek5239/my-resume:v1.0.0
    ```
    *(Instead of `:latest`)*

2.  **Redeploy:**
    ```bash
    docker compose up -d
    ```

## 03 December 2026

### Modern UI Redesign & 2026 Resume Content Update
- **Content Sync (`src/data/resume.ts`, `src/types/resume.ts`):**
  - Updated profile to 14+ years ServiceNow experience, CTA, 3× Rising Star, Community Mega Sage, GenAI/Now LLM AIOps, UI Builder Workspaces, CSDM v5, and IoT/Docker homelab highlights from `Vivek Sattanatha K - ServiceNow Resume_2026_Updated.docx`.
  - Added recent engagements: **TQIMA** (Jan 2026 – Present), **Inetum** (Sep 2025 – Jan 2026), **ServiceNow** (Jul 2025 – Sep 2025), and updated **Mercedes Benz Group AG** (Jun 2023 – Jul 2025).
  - Replaced dead `logo.clearbit.com` URLs with vector gradient company monogram tiles (zero console/network errors).
- **UI Modernization:**
  - **Navbar:** Floating glassmorphic bar with IntersectionObserver active section highlight, header accent palette switcher, dark/light toggle, and quick Resume PDF button.
  - **Hero:** Two-column Bento layout with architectural grid backdrop, interactive focus pillars, 2×2 flip stat cards, and credential badges.
  - **Experience:** Focus-area filter pills (`Architecture`, `ITOM & CMDB`, `Platform & Dev`), collapsible/expandable role cards, and highlight chips.
  - **Skills & Appreciations:** Live skill filter search, tiered Certification & Community Recognition grid, category-filtered Appreciations grid, and Radix Dialog lightbox with prev/next keyboard navigation.
  - **Config & Font Bundling:** Wired `appConfig.ui.defaultTheme` and `showAppreciations` in `src/App.tsx`, and moved `@fontsource` imports to `src/main.tsx` so production builds bundle font files cleanly.
  - **Availability & Right to Work:** Added UK Permanent Resident (ILR) and Outside IR35 / Remote Contracts status pills to the top Hero header.
