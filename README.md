# Montora

Job board platform for Montenegro — find your dream job or hire talent across Podgorica, Budva, Tivat and beyond.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command     | Description        |
|------------|--------------------|
| `npm run dev`   | Start dev server   |
| `npm run build` | Production build   |
| `npm run start` | Start production   |
| `npm run lint`  | Run ESLint         |

## Project Structure

```
app/
├── page.tsx              # Home (landing)
├── jobs/page.tsx         # Job listings (public)
├── employer/
│   └── dashboard/page.tsx  # Employer job management
├── components/           # Shared UI
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── JobCard.tsx
│   ├── jobs/             # Jobs page components
│   └── employer/         # Employer dashboard components
└── globals.css
```

## Main Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero search |
| `/jobs` | Browse jobs with filters and pagination |
| `/employer/dashboard` | Employer dashboard — manage listings, stats, applicants |

## Design

- **Primary:** `#134e17` (green)
- **Primary hover:** `#0e3a11`
- **Primary light:** `#dcfce7`
- **Background subtle:** `#f6f8f6`
- **Text main:** `#121712`
- **Text secondary:** `#678369`

## Screenshots

### Main page (Landing)

Hero with search bar (Keywords, Location, Job Type) and circular search button.

![Main page](public/mainpage.png)

### Job listings

Public job search with sidebar filters (Job Type, Salary Range, Experience), sort, and job cards.

![Job listings](public/jobslisting.png)

### Employer dashboard

Job Listings management: stats (Active Jobs, Views, Applicants, Interviews), status filters, and table with Boost/Edit/Relist actions.

![Employer dashboard](public/employerdashboard.png)

Screenshots are stored in `public/` and are included in the repo.
