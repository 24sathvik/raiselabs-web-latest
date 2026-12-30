# Raise Lab Equipment website

Next.js 15 (App Router), Tailwind CSS v4 and TypeScript.

## Run locally

    npm install
    npm run dev

## Where things are

- `src/lib/data.ts`: products and categories
- `content/blog/`: blog posts (Markdown)
- `content/news.json`: news posts
- `public/admin/`: Decap CMS for blog and news (needs Netlify Identity and Git Gateway)
- `src/components/pages/ContactView.tsx`, `ServiceView.tsx`: forms (EmailJS; Cloudinary for uploads)

## Environment

- `NEXT_PUBLIC_BASE_URL` (optional): defaults to https://raiselabequip.com
