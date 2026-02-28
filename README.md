# QuickHire — Job Board Application

A full-stack job board built with **Next.js 16**, **Prisma**, **MySQL**, and **Zod** validation.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

---

## Features

- **Job Listings** — Browse, search, filter by category/location, and paginate results
- **Job Detail** — Full job descriptions with "Apply Now" modal form
- **Application System** — Submit applications with client + server-side Zod validation (duplicate check per email/job)
- **Admin Dashboard** — Add new jobs, delete existing ones, view applicants per job
- **RESTful API** — Clean REST endpoints with proper error handling and validation
- **Responsive Design** — Fully responsive UI with animated interactions (Framer Motion)
- **Database** — MySQL with Prisma ORM, indexed queries, cascading deletes

---

## Tech Stack

| Layer       | Technology                     |
| ----------- | ------------------------------ |
| Framework   | Next.js 16 (App Router)        |
| Language    | TypeScript 5                   |
| Database    | MySQL (XAMPP)                  |
| ORM         | Prisma 6                       |
| Validation  | Zod 4                          |
| Styling     | Tailwind CSS 4                 |
| Animations  | Framer Motion 12               |
| Icons       | react-icons                    |

---

## Prerequisites

- **Node.js** 18+ and npm
- **XAMPP** (or any MySQL 8 server) running on `localhost:3306`

---

## Getting Started

### 1. Clone & install

```bash
git clone <your-repo-url>
cd quickhire-next
npm install
```

### 2. Configure database

Create a `.env` file in the project root:

```env
DATABASE_URL="mysql://root@localhost:3306/quickhire"
```

> Adjust the credentials if your MySQL has a password.

### 3. Create the database

Open **phpMyAdmin** (http://localhost/phpmyadmin) or MySQL CLI and create the database:

```sql
CREATE DATABASE quickhire;
```

### 4. Push schema & generate client

```bash
npx prisma db push
npx prisma generate
```

### 5. Seed sample data

```bash
npm run seed
```

This creates 20 sample jobs and 4 sample applications.

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## API Reference

### Jobs

| Method   | Endpoint           | Description                          |
| -------- | ------------------ | ------------------------------------ |
| `GET`    | `/api/jobs`        | List jobs (supports `search`, `category`, `location`, `page`, `limit`) |
| `POST`   | `/api/jobs`        | Create a new job                     |
| `GET`    | `/api/jobs/[id]`   | Get a single job with applicant count |
| `DELETE` | `/api/jobs/[id]`   | Delete a job (cascades applications) |

### Applications

| Method   | Endpoint                       | Description                             |
| -------- | ------------------------------ | --------------------------------------- |
| `POST`   | `/api/applications`            | Submit an application (duplicate-safe)  |
| `GET`    | `/api/jobs/[id]/applications`  | List all applications for a job (admin) |

### Query Parameters (`GET /api/jobs`)

| Param      | Type   | Default | Description                |
| ---------- | ------ | ------- | -------------------------- |
| `search`   | string | —       | Search title/company       |
| `category` | string | —       | Filter by category         |
| `location` | string | —       | Filter by location         |
| `page`     | number | 1       | Page number                |
| `limit`    | number | 9       | Results per page           |

---

## Project Structure

```
app/
  page.tsx                  # Homepage (hero, categories, featured jobs)
  layout.tsx                # Root layout with fonts & global components
  globals.css               # Global styles, Tailwind theme
  jobs/
    page.tsx                # Job listings with search & filters
    [id]/
      page.tsx              # Job detail + Apply Now form
  admin/
    page.tsx                # Admin dashboard (CRUD jobs, view applicants)
  api/
    jobs/
      route.ts              # GET (list) + POST (create)
      [id]/
        route.ts            # GET (single) + DELETE
        applications/
          route.ts          # GET (list applications for a job)
    applications/
      route.ts              # POST (submit application)
components/
  Header.tsx                # Sticky header with nav
  Footer.tsx                # Site footer
  ScrollAnimations.tsx      # Scroll-triggered animation wrappers
  CategoryCard.tsx          # Category card component
  JobCard.tsx               # Featured job card
  LatestJobCard.tsx         # Latest job list item
  ui/
    Toast.tsx               # Animated toast notifications
    LoadingSpinner.tsx      # Loading spinner & page loader
    EmptyState.tsx          # Empty state display
lib/
  prisma.ts                 # Prisma client singleton
  validations.ts            # Zod schemas for API validation
prisma/
  schema.prisma             # Database schema (Job + Application)
  seed.ts                   # Database seed script
```

---

## Scripts

| Command          | Description                    |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start development server       |
| `npm run build`  | Production build               |
| `npm run start`  | Start production server        |
| `npm run lint`   | Run ESLint                     |
| `npm run seed`   | Seed the database              |

---

## Validation

All API inputs are validated with **Zod** schemas (see `lib/validations.ts`):

- **Create Job** — title (3-100 chars), company (2-100 chars), location, category, description (20+ chars), jobType
- **Create Application** — name (2-100 chars), email (valid format), resumeLink (valid URL), coverNote (10+ chars), jobId
- **Query Jobs** — page/limit as positive integers, search/category/location as optional strings

---

## License

MIT
