# heyyanixx Remotion Reels Starter (Free, Local Windows Render)

Render crisp **1080×1920, 30 fps** vertical agency & client promo Reels locally on Windows using **Remotion + React** — **₹0 AI video credits** and **no heavy GPU required**.

## 3-Step Windows Local Setup

### 1. Install dependencies
```powershell
cd remotion-reels
npm install
```

### 2. Preview & edit live in Remotion Studio
```powershell
npx remotion studio
```
Opens a live browser timeline where you can edit headlines, client names, colors, and product cards in real time.

### 3. Render MP4 locally (1080×1920, 30 fps)
```powershell
npx remotion render src/Root.tsx PromoReel out/promo-reel.mp4 --codec=h264 --crf=20
```

Or render for a specific client by passing props:
```powershell
npm run render:lsp
```

## Customize for Any Client
Edit the default props in `src/Root.tsx` (or pass `--props='{...}'` on the CLI) to swap:
- `hookTop`, `hookAccent`, `hookBottom` (first 3-second viral hook)
- `clientName`, `tagline`, `storeUrl` (featured client showcase)
- `services` (your studio's 3 core project tracks)
- `ctaUrl`, `socialHandle` (outro call-to-action)
