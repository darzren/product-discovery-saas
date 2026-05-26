# Product Discovery Agent — SaaS Web Interface

A lightweight, no-login, ephemeral web GUI for the Product Discovery Agent.
Users bring their own Anthropic API key (BYOK) — the owner pays $0 in API costs.

## How It Works

1. User enters their Anthropic API key (stored in browser `sessionStorage` only)
2. User names their initiative + optional description
3. Agent kicks off **Phase 0: Strategy Alignment** automatically
4. User works through **Phase 0 → Phase 4** conversationally
5. Closing the tab erases all data — zero persistence

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Deploy to Vercel

1. Connect this repo to [vercel.com](https://vercel.com) → New Project
2. No environment variables required (users bring their own API key)
3. Click Deploy

### Optional env vars

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_APP_TITLE` | `Product Discovery Agent` | App title shown in UI |

## Token Usage

Users bring their own [Anthropic API key](https://console.anthropic.com/keys).
The key is never stored on the server. The owner pays $0 in API costs.
