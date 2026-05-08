# Intelliocean AI Data Collection Website Specification

## Project Overview
- **Project Name**: Intelliocean AI Data Collection Website
- **Type**: B2B Corporate Website (Bilingual: EN/ZH)
- **Core Functionality**: Professional AI data collection services landing page with multi-language support
- **Target Users**: AI/ML teams, robotics companies, industrial vision firms seeking real-world data in China

## Technical Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- next-intl for internationalization

## Routing Structure
- `/` → redirects to `/en`
- `/en/*` → English pages
- `/zh/*` → Chinese pages

## Design Language

### Aesthetic Direction
Professional, restrained, B2B, tech-forward. Think Stripe meets industrial AI companies.

### Color Palette
- Primary: `#0F172A` (slate-900)
- Secondary: `#3B82F6` (blue-500)
- Accent: `#06B6D4` (cyan-500)
- Background: `#FFFFFF` (white)
- Surface: `#F8FAFC` (slate-50)
- Text Primary: `#1E293B` (slate-800)
- Text Secondary: `#64748B` (slate-500)
- Border: `#E2E8F0` (slate-200)

### Typography
- Headings: Inter (Google Fonts), clean sans-serif
- Body: Inter, 16px base
- Font weights: 400 (body), 500 (medium), 600 (semibold), 700 (bold)

### Spatial System
- Container max-width: 1280px
- Section padding: 96px vertical (desktop), 64px (mobile)
- Component spacing: 8px base unit

### Motion Philosophy
- Subtle entrance animations on scroll (fade-up, 400ms ease-out)
- Hover transitions: 200ms ease
- No flashy animations

## Navigation Structure
- Logo (left)
- Nav links: Home, Services, Data Scenarios, Pilot Process, Compliance, Contact
- Language switcher (EN | 中文)
- Mobile: hamburger menu with slide-in drawer

## Page Sections

### Hero Section
- Large headline with gradient accent
- Subheading explaining value proposition
- Two CTAs: "Request a Pilot" (primary), "Explore Services" (secondary)

### Core Value Propositions (4 cards)
- Real Industrial Scenarios
- Custom Data Collection
- Annotation and QC
- Compliance First

### Services Section
- 4 service categories with icons
- Robotics/Embodied AI Data
- Industrial Vision Data
- Human Workflow/BPO Process Data
- Data Annotation & Human Evaluation

### Pilot Process (5 steps)
- Step-by-step horizontal timeline
- Requirement Discovery → Scenario Matching → Sample Collection → Annotation and QC → Delivery and Iteration

### Compliance Section
- Trust signals and compliance points
- Privacy-focused messaging

### Contact Section
- Contact form with all required fields
- Direct contact info sidebar

## Footer
- Company info
- Quick links
- Contact details
- Copyright

## Contact Information
- Name: Zuobin Wang
- Company: Intelliocean Galaxy (Zhejiang) Technology Co., Ltd.
- Email: wangzuobin@zdeep.net
- WhatsApp: +8618268867327
- WeChat: 18268867327
- Location: Hangzhou, China