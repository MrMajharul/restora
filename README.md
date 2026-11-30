# Restora — Premium Restaurant Website

A fictional five-page restaurant website portfolio demo built with Next.js App Router, TypeScript and Tailwind CSS.

## Pages
Home, About, Menu (category filters), Gallery (lightbox), Contact (reservation inquiry via WhatsApp).

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Configure
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your WhatsApp number in international format without `+` or spaces. Update `NEXT_PUBLIC_SITE_URL` before deployment.

## Important demo limitations
This is a portfolio concept, not a real restaurant. Business details, prices, location and content are illustrative. The map section currently links to Google Maps search; it is not an embedded map. The WhatsApp number is a placeholder until configured. Images load from Unsplash and require internet access.
