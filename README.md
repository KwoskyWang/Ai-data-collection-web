# Intelliocean Website

Bilingual (EN/ZH) corporate website for Intelliocean Galaxy - AI data collection services based in Hangzhou, China.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) - it will redirect to `/en`.

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

## Deployment to Vercel

This project is optimized for Vercel deployment.

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_GITHUB_USERNAME/intelliocean-website)

### Option 2: CLI Deploy

```bash
# Install Vercel CLI if needed
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Option 3: Git Integration

1. Push this project to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel will auto-detect Next.js and deploy

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx      # Locale layout with fonts/metadata
│   │   └── page.tsx        # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx     # Top navigation
│   ├── Footer.tsx          # Footer
│   ├── Hero.tsx            # Hero section
│   ├── Values.tsx          # Core value propositions
│   ├── Services.tsx        # Services section
│   ├── PilotProcess.tsx    # Process steps
│   ├── Compliance.tsx      # Compliance section
│   ├── Contact.tsx         # Contact section
│   └── ContactForm.tsx     # Contact form
├── i18n.ts                 # i18n configuration
├── middleware.ts           # Locale routing middleware
messages/
├── en.json                 # English translations
└── zh.json                 # Chinese translations
```

## Routes

- `/` - Redirects to `/en`
- `/en` - English homepage
- `/zh` - Chinese homepage

## Custom Domain (Optional)

To use a custom domain with Vercel:

1. Go to Project Settings → Domains
2. Add your domain (e.g., `intelliocean.com`)
3. Update DNS records as instructed by Vercel
4. Configure `next.config.js` if needed

## Environment Variables

No environment variables required for basic deployment.

## Features

- Responsive design (mobile, tablet, desktop)
- SEO metadata
- Bilingual support (English/Chinese)
- Contact form
- Smooth scroll navigation
- Professional B2B design aesthetic