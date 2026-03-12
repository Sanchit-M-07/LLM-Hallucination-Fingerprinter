# LLM Hallucination Fingerprinter — Next.js

A full-stack adversarial probing dashboard built in **Next.js 14 (App Router)**.  
Runs completely locally in VS Code with `npm run dev`. No backend or API keys needed to explore the UI — all probing is simulated with realistic mock data.

---

## Quick Start (VS Code)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Pages

| Route | What it does |
|---|---|
| `/` | Landing page with live probe ticker |
| `/dashboard` | Reliability heatmap + bar + radar charts |
| `/probe` | Interactive adversarial probe runner with live terminal log |
| `/report` | Trust Query API tester with result history |

---

## Tech Stack

- **Next.js 14** (App Router)
- **Recharts** — bar, radar, area charts
- **Framer Motion** — page transitions (optional)
- **Tailwind CSS** — utility classes + custom theme
- **JetBrains Mono + Syne + DM Sans** — Google Fonts
- Mock data in `lib/data.js` (replace with real API calls)

---

## Connecting a Real Backend

Replace `simulateTrustQuery` and `simulateProbe` in `lib/data.js` with real `fetch()` calls to your FastAPI backend:

```js
// lib/data.js
export async function runTrustQuery(model, domain, query) {
  const res = await fetch('http://localhost:8000/trust/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, domain, query }),
  });
  return res.json();
}
```

---

## Project Structure

```
app/
  layout.js           Root layout + fonts
  page.js             Landing page
  dashboard/page.js   Reliability map dashboard
  probe/page.js       Probe runner
  report/page.js      Trust query tester
components/
  Navbar.js           Shared navigation
lib/
  data.js             Mock data + simulation logic
styles/
  globals.css         Theme, fonts, animations
```
