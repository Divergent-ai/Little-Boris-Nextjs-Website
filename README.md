# Little Boris — deployment-ready Next.js creator website

A bespoke, responsive website for **Little Boris**, a UK comedy streamer. It is designed to keep viewers engaged after a live broadcast and to provide interactive tools that can be opened during a stream.

## Included

- Home page with animated “Big Boris / Little Boris” hero artwork
- About page and independent-comedy disclaimer
- Interactive Playground with:
  - random live-stream challenges
  - adjustable “Boris-o-meter”
  - applause counter
- Server-protected members area with:
  - signed, HTTP-only session cookies
  - access-code login and logout
  - interactive member poll stored privately in the browser
  - protected downloadable emergency tea-break card
- UK-focused terms and conditions page
- Animated route loading screen and button loading feedback
- Responsive mobile navigation
- SEO metadata, JSON-LD, sitemap, robots file and web app manifest
- Security headers, health endpoint and standalone Docker output
- Original SVG logo and mascot artwork; no external images or font downloads
- Reduced-motion support and keyboard-visible focus states

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Plain CSS for a dependency-light, self-contained build
- Node.js 20.9+ (Node.js 22 recommended)

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The default development member code is:

```text
tea-and-chaos
```

Change it before publishing.

## Required production environment variables

```env
AUTH_SECRET=use-a-long-random-secret-of-at-least-32-characters
MEMBER_ACCESS_CODE=replace-with-your-private-member-code
NEXT_PUBLIC_STREAM_URL=https://www.tiktok.com/@littleboris
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/littleboris
NEXT_PUBLIC_CONTACT_EMAIL=hello@littleboris.co.uk
NEXT_PUBLIC_SITE_URL=https://littleboris.co.uk
```

Generate a strong authentication secret with:

```bash
openssl rand -base64 48
```

`AUTH_SECRET` is mandatory when the members area is used in production. The site deliberately refuses to create production sessions without it.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

The production build uses Next.js’s supported Webpack builder for reliable CI and container builds:

```json
"build": "next build --webpack"
```

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Add the environment variables above.
4. Deploy. Vercel detects Next.js automatically.
5. Add the final domain to `NEXT_PUBLIC_SITE_URL`, then redeploy so canonical metadata and the sitemap use the correct URL.

## Deploy with Docker

```bash
docker build -t little-boris .
docker run --rm -p 3000:3000 \
  -e AUTH_SECRET="your-long-secret" \
  -e MEMBER_ACCESS_CODE="your-member-code" \
  -e NEXT_PUBLIC_SITE_URL="https://littleboris.co.uk" \
  little-boris
```

## Content configuration

Public links and legal/contact details are centralised in:

```text
lib/site.ts
```

Most page copy is held directly in each route under `app/`, making it easy to edit without a CMS.

## Members implementation

The supplied members gate is appropriate for a single shared creator access code:

- credentials are checked only on the server
- successful login creates a signed, expiring, HTTP-only cookie
- the Clubhouse and download route verify that cookie server-side
- the cookie is `Secure` in production and uses `SameSite=Strict`

For individual paid accounts, replace the shared-code gate with a provider such as Supabase Auth, Clerk or Auth.js and connect payments to Stripe. The page and route structure can remain the same.

## Legal note

The terms page is a practical UK-oriented starting point, not a substitute for legal review. Before collecting email addresses, analytics, payments or other personal data, add a tailored privacy notice and consent controls where required.
