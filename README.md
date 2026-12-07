# Spur first-run Home: concept redesign

A concept by **Naman Raj** for Spur's design hiring task ("fix one thing in Spur, and build it"). Not affiliated with Spur.

- **Live build:** the root page
- **Design rationale (before vs after):** `#/design`

## What it fixes
A new brand that skips the channel step lands on a Home that says "trial hasn't started" next to a red "view-only mode, choose a plan" card, shows five different "connect" buttons and a wall of zeros, and hides the hardest question ("Where is your WhatsApp number today?") behind "Connect".

The redesign:
1. One honest trial strip: not started, starts when you connect, no card.
2. One "Go live in 3 steps" checklist with a single next action.
3. Two plain-language questions that pick the right way to connect WhatsApp, with what happens to existing chats.
4. "Test it like a customer": the agent in a WhatsApp-style chat.
5. Cards that say what turns on, instead of zeros.

## Stack
Vite, React, TypeScript, Tailwind v4. Tokens (Geist, Spur blue `oklch(0.488 0.243 264.376)`, 10px card radius, canvas grey) were sampled from Spur's live app.
Brand, numbers and agent replies are sample data, and the Meta connection is simulated.

```bash
npm install
npm run dev
npm run build      # static output in dist/, relative paths for GitHub Pages
node scripts/shots.mjs http://localhost:5173/   # regenerate after/ screenshots (needs Playwright)
```
