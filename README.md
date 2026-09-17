# Porto-CMS

A modular portfolio content management system and developer showcase engine built with Next.js 15, Drizzle ORM, and Tailwind CSS.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-orange)](https://orm.drizzle.team/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-teal)](https://tailwindcss.com/)

## Installation

Clone the repository and install dependencies using pnpm:

```bash
git clone https://github.com/DiaztMF/Porto-CMS.git
cd Porto-CMS
pnpm install
```

## Quick Start

1. Create a `.env.local` configuration file:

```bash
DATABASE_URL="postgresql://user:password@endpoint.neon.tech/neondb?sslmode=require"
ADMIN_SECRET_KEY="your-admin-passkey"
```

2. Initialize schema and start local development:

```bash
pnpm db:push
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to view your portfolio, or navigate to `/admin` to access the CMS editor.

## What is Porto-CMS?

`Porto-CMS` is a headless-friendly portfolio and case-study management system designed for software engineers and designers. It provides an intuitive management panel to curate project showcases, tech stacks, live demonstration links, and client testimonials without hardcoding static HTML.

## Why Porto-CMS?

Updating static portfolio code manually for every new project takes valuable time away from building. `Porto-CMS` separates content authoring from presentation logic, allowing developers to publish new case studies and metrics instantly via a web UI.

## API / Routes

### Server Actions & Routes
- `getPublishedProjects()`: Returns all active portfolio projects sorted by priority and date.
- `createProjectAction(formData)`: Adds a new case study with screenshots, repository URLs, and tags.
- `updateProjectAction(id, data)`: Modifies existing project copy and feature highlights.

## Examples

Fetching and rendering case studies in React Server Components:

```typescript
import { getProjects } from '@/lib/db/queries';

export default async function ProjectsSection() {
  const projects = await getProjects({ isFeatured: true });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((item) => (
        <article key={item.id} className="p-6 border rounded-xl">
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="text-muted-foreground mt-2">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
```

## Architecture & Development Guides

- App Architecture: Next.js 15 App Router with hybrid SSR and Server Actions.
- Data Layer: Drizzle ORM connecting to Neon Serverless Postgres.
- UI Design: Tailwind CSS with dark-mode first design tokens.

## License

MIT License. See [LICENSE](LICENSE) for full details.