# Developer Portfolio: TODO

A modern developer portfolio built on the **Laravel React Starter Kit** (Laravel + Inertia + React + TypeScript + Tailwind + shadcn/ui).

**Core requirements**

1. Apps/projects shown on the portfolio are managed from the admin panel
2. Contact form submissions from the portfolio appear in the admin panel
3. Skills and other portfolio content are added/edited from the admin panel

> **Status snapshot (Nov 21, 2026):** The public portfolio and every admin module (including education/certifications) are implemented. The admin UI/UX has been unified under the Brass & Slate design system: shared page headers, badges, icon tiles, stat cards, form actions and list surfaces replace the previous ad-hoc rainbow styling, with always-visible row actions and labeled icon buttons for touch/keyboard users. Landing page Lighthouse: 100 Accessibility / 100 Best Practices / 100 SEO in both themes with zero console errors. Inertia SSR, env-gated analytics, and Inertia Vite page code splitting are in place. `composer ci:check` passes (Vite+ format/lint, TypeScript, Pint, PHPStan, 104 tests / 102 passed / 2 skipped). A git repo now exists with commits through `6538bea`. Remaining blocker: production deployment (hosting, domain, mail/queue worker, backups, monitoring). Lighthouse's Performance score is unavailable in this environment (`lighthouse@13.6.0` is not installed), so build-level bundle evidence is recorded instead.

---

## Phase 0: Project Setup

- [x] Install the starter kit: `laravel new portfolio` → choose **React**
- [x] Configure `.env` (app name, URL, database, mail driver)
- [x] Choose a database (SQLite for dev, MySQL/PostgreSQL for production)
- [x] Run `php artisan migrate` and confirm the starter kit's auth works (all 19 migrations applied)
- [x] Run `npm install && npm run dev` and confirm Vite + HMR work
- [x] Run `php artisan storage:link` (for uploaded images)
- [x] Initialize git repo, add `.gitignore`, make first commit
- [x] Set up code quality tools: Laravel Pint, PHPStan, Vite+ (Oxlint/Oxfmt), TypeScript strict mode — ESLint/Prettier themselves are not installed
- [x] Decide on theme: light/dark mode (starter kit appearance settings can be reused)

---

## Phase 1: Authentication & Admin Access

The starter kit ships with login, registration, password reset and settings. Reuse it, but lock the admin down.

- [x] Add `is_admin` boolean to `users` table (migration)
- [x] Create `EnsureUserIsAdmin` middleware and register an `admin` alias
- [x] **Disable public registration** (remove register route/page or gate it)
- [x] Create an admin seeder (`php artisan db:seed --class=AdminSeeder`) using env credentials
- [x] Group all admin routes under `/admin` with `auth`, `verified`, `admin` middleware
- [x] Add login rate limiting (already in Fortify; verify it's active)
- [x] Redirect non-admins away from `/admin/*`
- [x] (Optional) Enable two-factor authentication

---

## Phase 2: Database Design

Create migrations, models, factories and seeders for each table.

### `projects` (apps built)

- [x] `id`, `title`, `slug` (unique), `summary` (short), `description` (long/markdown)
- [x] `thumbnail` (path), `live_url`, `repo_url`, `video_url` (nullable)
- [x] `role`, `status` (draft/published), `is_featured`, `sort_order`
- [x] `started_at`, `completed_at` (nullable)
- [x] timestamps, soft deletes

### `project_images` (screenshots/gallery)

- [x] `id`, `project_id` (FK, cascade), `path`, `caption`, `sort_order`

### `skills`

- [x] `id`, `name`, `category` (e.g. Frontend, Backend, DevOps, Tools), `icon` (path or icon name), `proficiency` (0-100, optional), `is_visible`, `sort_order`

### `project_skill` (pivot)

- [x] Link projects to the tech stack used (many-to-many)

### `messages` (contact submissions)

- [x] `id`, `name`, `email`, `subject`, `message`, `ip_address`, `user_agent`
- [x] `read_at` (nullable), `is_starred`, `is_spam`, timestamps, soft deletes

### `experiences`

- [x] `id`, `company`, `position`, `description`, `location`, `start_date`, `end_date` (nullable), `is_current`, `sort_order`

### `educations` / `certifications` (optional)

- [x] `id`, `institution`, `title`, `description`, `start_date`, `end_date`, `credential_url`, `sort_order`

### `services` (what you offer)

- [x] `id`, `title`, `description`, `icon`, `sort_order`, `is_visible`

### `testimonials` (optional)

- [x] `id`, `author_name`, `author_role`, `avatar`, `quote`, `is_visible`, `sort_order`

### `social_links`

- [x] `id`, `platform`, `url`, `icon`, `sort_order`, `is_visible`

### `settings` (site-wide, key/value or single-row table)

- [x] Hero: `hero_headline`, `hero_subheadline`, `hero_cta_text`, `hero_cta_url`
- [x] About: `about_title`, `about_body`, `profile_photo`
- [x] Contact info: `public_email`, `phone`, `location`
- [x] `resume_file` (PDF upload)
- [x] SEO: `site_title`, `meta_description`, `og_image`
- [x] `available_for_hire` (boolean + label)

### Models & relations

- [x] Define Eloquent relations (Project ↔ ProjectImage, Project ↔ Skill)
- [x] Add scopes: `published()`, `featured()`, `visible()`, `ordered()`, `unread()`
- [x] Add factories and seeders with realistic sample data

---

## Phase 3: Public Portfolio (React pages)

Create `PortfolioController` + Inertia page(s) with a public layout (separate from the admin layout).

### Layout & shared components

- [x] `PublicLayout` with sticky navbar (smooth-scroll links, mobile menu) and footer
- [x] Dark/light mode toggle
- [x] Reusable section wrapper, section heading, buttons, badges, cards (shadcn/ui)
- [x] Add subtle animations (Framer Motion or CSS) on scroll/hover
- [x] Skeleton / empty states for sections with no data

### Home page sections (all data pulled from DB via Inertia props)

- [x] **Hero**: name, headline, short intro, CTA buttons (View work / Contact), available-for-hire badge
- [x] **About**: bio, photo, resume download button
- [x] **Skills**: grouped by category, icon + name (optional proficiency bar)
- [x] **Featured Projects**: cards with thumbnail, summary, tech badges, live/repo links
- [x] **Services** (optional)
- [x] **Experience** timeline (and education/certifications)
- [x] **Testimonials** (optional)
- [x] **Contact**: form + public email + social links

### Projects

- [x] `/projects` index page: grid of all published apps, filter by skill/tech, search
- [x] `/projects/{slug}` detail page: description, gallery/lightbox, tech stack, links, next/prev project
- [x] Only show `status = published` projects
- [x] Paginate or lazy-load if the list grows

### Quality

- [x] Fully responsive (mobile-first)
- [x] Accessibility: semantic HTML, alt text, focus states, color contrast, keyboard nav
- [x] Optimize images (resize on upload, lazy loading, WebP)

---

## Phase 4: Contact Form → Admin Inbox

### Public side

- [x] `POST /contact` route + `StoreMessageRequest` (validate name, email, subject, message)
- [x] Inertia form with inline validation errors and success toast
- [x] Spam protection: honeypot field, `throttle` middleware (e.g. 5/hour per IP)
- [ ] (Optional) Cloudflare Turnstile / reCAPTCHA
- [x] Save message to `messages` table with IP and user agent
- [x] Send email notification to admin (queued Mailable/Notification)
- [x] (Optional) Auto-reply confirmation to the sender

### Admin side

- [x] `/admin/messages` inbox table: sender, subject, date, read/unread badge
- [x] Search, filter (unread / starred / spam), sort, pagination
- [x] Message detail view (marks as read automatically)
- [x] Actions: mark read/unread, star, mark spam, delete (single + bulk)
- [x] "Reply via email" button (`mailto:` link or send from the app)
- [x] Unread count badge in the admin sidebar and dashboard
- [x] (Optional) Export messages to CSV

---

## Phase 5: Admin Panel

Build on the starter kit's authenticated app layout (sidebar). Add navigation items for each module.

### Layout

- [x] Sidebar: Dashboard, Projects, Skills, Messages, Experience, Services, Social Links, Site Settings, Account Settings
- [x] Reusable admin components: DataTable, ConfirmDialog, FormField, ImageUploader, Toast, EmptyState
- [x] Form handling with Inertia `useForm`, validation errors shown per field

### Dashboard

- [x] Stat cards: total projects, published vs draft, skills count, unread messages
- [x] Recent messages list
- [x] Quick actions: Add project, Add skill

### Projects (apps built) CRUD

- [x] List with thumbnail, title, status, featured toggle, drag-and-drop reorder
- [x] Create / edit form: all fields, markdown or rich-text editor for description
- [x] Thumbnail upload + multi-image gallery upload with reorder and delete
- [x] Multi-select tech stack (from Skills)
- [x] Auto-generate slug from title (editable, unique)
- [x] Draft/published toggle, featured toggle
- [x] Delete with confirmation (soft delete) and cleanup of stored images
- [x] Preview button (opens public detail page)

### Skills CRUD

- [x] List grouped by category, with visibility toggle and reorder
- [x] Create / edit: name, category, icon, proficiency, visibility
- [x] Prevent/handle deletion when a skill is attached to projects
- [x] React pages: index with inline create form, edit page
- [x] Manage categories via free text on skill create/edit (no separate `skill_categories` table needed)

### Other content CRUD

- [x] Experience — React pages
- [x] Education and certifications — admin CRUD (controllers, routes, pages, sidebar entries, cache invalidation and feature tests)
- [x] Services — React pages
- [x] Testimonials — React pages
- [x] Social links — React pages

### Site Settings page

- [x] Edit hero text, about text, profile photo, resume upload — React page
- [x] Edit public contact info and availability status — React page
- [x] Edit SEO defaults (title, description, OG image) — React page

### Shared admin concerns

- [x] Form Requests for every create/update with proper validation rules
- [x] Policies or middleware ensuring only admins can access/modify
- [x] Flash messages (success/error) after each action
- [x] Cache public portfolio data and clear cache when admin updates content

---

## Phase 6: SEO, Performance & Polish

- [x] Per-page `<Head>` titles and meta descriptions (Inertia Head)
- [x] Open Graph / Twitter card tags (use project thumbnail for project pages)
- [x] `sitemap.xml` and `robots.txt`
- [x] JSON-LD structured data (Person, and project pages)
- [x] Enable SSR (Inertia SSR) for better SEO — SSR entry/bundle, canonical URLs and `build:ssr` script added; health endpoint and server-rendered homepage verified with the production bundle
- [x] Custom 404 / 500 pages
- [x] Favicon and web manifest
- [x] Performance pass: eager-load relations (avoid N+1), image optimization on upload
- [x] Lighthouse 100 Accessibility / 100 Best Practices / 100 SEO locally (dark + light, zero console errors, no horizontal overflow)
- [x] Code splitting — the `@inertiajs/vite` plugin resolves every Inertia page as a dynamic import; production build emits 95 JS chunks (home `34.9 KB`, projects index `9.7 KB`, project detail `8.6 KB` raw). Initial homepage route loads 21 chunks ≈ `627.6 KB` raw / `196.4 KB` gzip.
- [ ] (Optional) Lighthouse Performance benchmark — not run locally: `npx --no-install lighthouse` reports missing `lighthouse@13.6.0`. Accessibility / Best Practices / SEO are all 100 in both themes.
- [x] Add analytics — env-gated Plausible loader (`VITE_PLAUSIBLE_DOMAIN`, `VITE_PLAUSIBLE_SCRIPT`) documented in `.env.example` and wired into both client and SSR entries

---

## Phase 7: Testing

- [x] Feature tests: public pages render with data
- [x] Feature tests: contact form validation, saving, throttling, notification sent
- [x] Feature tests: admin CRUD for projects, skills, settings
- [x] Feature tests: non-admin and guests cannot access `/admin/*`
- [x] Test image upload and deletion (use `Storage::fake`)
- [ ] (Optional) Browser tests with Pest v4 / Playwright
- [x] Run code-quality checks in CI (GitHub Actions) — `.github/workflows/tests.yml` runs `composer ci:check` (Vite+ Oxfmt/Oxlint, TypeScript, Pint, PHPStan and Pest). `composer ci:check` passes locally; ESLint is intentionally not used because Vite+ ships Oxlint/Oxfmt

---

## Phase 8: Deployment

Documentation only so far — no hosting provider, production environment, or live domain has been set up.

- [x] Deployment documentation (DEPLOY.md) with hosting options and step-by-step guide
- [ ] Choose hosting (Laravel Forge + VPS, Laravel Cloud, Railway, Render, shared hosting)
- [ ] Set production `.env` (`APP_ENV=production`, `APP_DEBUG=false`, real `APP_URL`)
- [ ] Configure production database and mail (Resend, Postmark, SES, SMTP)
- [ ] Run `npm run build`, `php artisan migrate --force`, `storage:link` — all work locally; not yet run in production
- [ ] Cache config/routes/views: `php artisan optimize` (only documented; no production cache files yet)
- [ ] Set up queue worker (for queued emails) and scheduler if used
- [ ] Configure HTTPS (Let's Encrypt) and custom domain
- [ ] Set up file storage (local disk or S3/R2) for uploads — local `public` disk + storage link only
- [ ] Seed the admin user, then log in and add real content — local admin + sample content exist; no production content yet
- [ ] Set up automated database + uploads backups
- [ ] Set up error monitoring (Sentry, Flare)

---

## Nice-to-Haves (Backlog)

- [ ] Blog / articles module managed from admin
- [ ] Project categories and case-study layout
- [ ] Multi-language support
- [ ] Visitor analytics inside the admin dashboard
- [ ] Draft preview links for unpublished projects
- [ ] Command palette (Cmd+K) in admin
- [ ] Activity log for admin changes
- [ ] Public GitHub activity / pinned repos integration
- [ ] Booking link (Calendly/Cal.com) in the contact section

---

## Suggested Build Order

1. Phase 0 → 1 → 2 (foundation)
2. Phase 5 for **Projects** and **Skills** admin first, so there is real data
3. Phase 3 public pages consuming that data
4. Phase 4 contact form + admin inbox
5. Remaining admin modules (experience, education/certifications, services, settings)
6. Phases 6 → 7 → 8

## Definition of Done

- [x] Admin can add/edit/delete apps, skills, and other content without touching code — every module has admin CRUD
- [x] Every portfolio section reflects admin changes immediately — public cache is cleared on admin writes (including education/certifications)
- [x] Contact submissions appear in the admin inbox and trigger an email notification — saved with IP/UA, queued admin mail + auto-reply; local mailer is `log` and no production queue worker is configured
- [ ] Site is responsive, accessible, fast, and deployed on a live domain — responsive layout and Lighthouse 100 (A11y/BP/SEO) verified locally; code-split bundles measured, but Lighthouse Performance could not be run and there is no live deployment
