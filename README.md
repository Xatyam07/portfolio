# Satyam Mishra · Developer portfolio

[Visit satyam.site](https://satyam.site/) · [Selected works](https://satyam.site/#works) · [Contact](https://satyam.site/#contact)

This repository contains the Next.js application behind my personal portfolio. It brings together my work in full-stack development, applied AI, cybersecurity and mobile engineering.

## Explore the site

**Film mode** pairs a scroll-controlled portrait with a metro journey through my background and projects. Scroll in either direction to move through the chapters.

**Recruiter mode** puts my experience, technical skills, certifications and résumé in a compact layout.

## Selected projects

| Project | What I built |
| --- | --- |
| [VenueVerse](https://www.venueverse.sbs/) | A venue discovery and booking platform used by 200+ people, including hotel owners and customers. |
| GuardianX | An Android app for family location sharing and screen-time insights. |
| [Cyber Threat AI](https://cyberthreatai.me/) | A tool for checking suspicious messages, links and media for signs of manipulation. |
| FoodBridge | A donation workflow connecting food providers, NGOs and volunteer drivers. |
| Speech Sentiment Detection | A model that estimates sentiment from recorded speech. |
| [HomeServiceAI](https://homesphereai.vercel.app/) | A web app for finding household services. |

## Run locally

Install Node.js and npm, then run the following commands from a terminal.

```bash
git clone https://github.com/Xatyam07/portfolio.git
cd portfolio/portfolio-main
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The application lives in the nested [portfolio-main](./portfolio-main/) directory. Run all npm commands there.

### Contact form

To test email delivery, copy `.env.example` to `.env.local` inside `portfolio-main`. Set `RESEND_API_KEY` and any other values listed in the example. Keep the key server-side and leave `.env.local` out of Git.

The contact form sends requests to `POST /api/contact`.

## Project structure

| Path inside `portfolio-main/` | Contents |
| --- | --- |
| `src/app/` | Next.js pages, global styles and API routes |
| `src/components/sections/` | Hero, metro journey, projects and recruiter view |
| `src/data/` | Portfolio content, experience and certificates |
| `public/` | Portraits, videos, icons and résumé |

## Verify a production build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

The site runs on Vercel. Use `portfolio-main` as the project root and `main` as the production branch. Configure the contact form environment variables in Vercel before testing email delivery.
