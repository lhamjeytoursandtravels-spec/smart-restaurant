# Smart Restaurant — Phase 1

A luxury, responsive marketing website for a restaurant automation SaaS product, built with React + Vite and ready for Netlify.

## Included in Phase 1
- Responsive marketing homepage
- Feature overview
- How-it-works section
- Indicative INR pricing cards
- Demo request form (opens the visitor's email application)
- No online customer payments; guests can view or request bills, with payment handled in person
- Mobile navigation
- Netlify SPA redirect configuration

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- A GitHub account (for Netlify deployment)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build for production
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Netlify
1. Create a new GitHub repository named `smart-restaurant`.
2. Upload the contents of this project (the files inside this folder, not the ZIP itself).
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select `smart-restaurant`.
5. Set build command to `npm run build` and publish directory to `dist`.
6. Click **Deploy**. The included `netlify.toml` also supplies these settings.
7. After deployment, open the Netlify-provided URL and test desktop and mobile layouts.

## Demo form note
The demo form currently prepares an email using `mailto:`. Replace `hello@smartrestaurant.in` in `src/main.jsx` with your real business email. In a later phase, connect a server-side form handler or Supabase Edge Function so leads are stored reliably without depending on the visitor's email app.

## Phase 2 roadmap
- Supabase project and environment variables
- Secure restaurant registration and login
- Tenant-aware restaurant records and role-based access
- Restaurant subdomains and custom-domain mapping
- Protected dashboards

## Important
This is Phase 1's public marketing website, not the production restaurant operations backend. Login is a placeholder until Phase 2. Pricing is illustrative and can be changed before launch.
