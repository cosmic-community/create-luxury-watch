# Create Luxury Watch

![App Preview](https://imgix.cosmicjs.com/04276300-8c92-11f1-9ff8-2321876fccd4-autopilot-photo-1523275335684-37898b6baf30-1785469418794.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An elegant, editorial luxury watch catalog built with Next.js and Cosmic. Explore curated collections, a filterable watch catalog, and verified customer reviews.

## Features

- Cinematic homepage hero, featured watches, and collection highlights
- Collections index and individual collection pages with associated watches
- Watches catalog filterable by collection, movement, case material, and price
- Full watch detail pages: gallery, price, reference number, movement, case material, case size, in-stock status, rich description, and reviews
- Reviews section with star ratings, headlines, and verified-owner badges
- About / Contact page with a working front-end contact form
- Fully responsive, accessible, SEO-friendly with per-page metadata
- Strict TypeScript throughout

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a6c19705d3bf2ec35d681f2&clone_repository=6a6c38645d3bf2ec35d69919)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Create a luxury watch website with products, categories, and reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "Create Luxury Watch". The content is managed in Cosmic CMS with the following object types: collections, watches, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type. A luxury watch brand website and catalog. Elegant, editorial, high-end aesthetic with generous whitespace, refined serif headings, and large product photography. Pages: a homepage with a cinematic hero, featured watches, and collection highlights; a collections index and individual collection pages showing the watches in each collection; a watches catalog with filtering by collection, movement, case material, and price; individual watch detail pages showing the featured image, image gallery, price, reference number, movement, case material, case size, in-stock status, full rich-text description, and customer reviews for that watch; a reviews section showing ratings, headlines, reviewer names, and verified-owner badges; and an about/contact page. Pull all content from the existing Cosmic content types: collections, watches, and reviews. Fully responsive, fast, SEO-friendly with per-page metadata.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) (App Router)
- [Cosmic](https://www.cosmicjs.com) headless CMS via the [Cosmic SDK](https://www.cosmicjs.com/docs)
- TypeScript (strict mode)
- Tailwind CSS with `@tailwindcss/typography`
- Bun package manager

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic account with a bucket containing `collections`, `watches`, and `reviews` object types

### Installation

```bash
bun install
```

Set your environment variables (see below), then run:

```bash
bun run dev
```

Visit `http://localhost:3000`.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all watches with connected collection resolved
const { objects: watches } = await cosmic.objects
  .find({ type: 'watches' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch reviews for a specific watch
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.watch': watchId })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads from three Cosmic object types:

- **collections** — `name`, `description`, `hero_image`
- **watches** — `name`, `reference_number`, `price`, `description`, `movement`, `case_material`, `case_size`, `featured_image`, `gallery`, `collection`, `in_stock`
- **reviews** — `reviewer_name`, `rating`, `headline`, `review`, `watch`, `verified_owner`

All content displayed is fetched live from your bucket — add, edit, or remove objects in Cosmic and the site updates automatically.

## Deployment Options

### Vercel

1. Push this repo to GitHub
2. Import into [Vercel](https://vercel.com)
3. Add environment variables in Project Settings
4. Deploy

### Netlify

1. Push this repo to GitHub
2. Import into [Netlify](https://netlify.com), framework preset: Next.js
3. Add environment variables in Site Settings
4. Deploy

### Environment Variables (set in your hosting platform)

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```
<!-- README_END -->