# Muse AI Content Engine

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![n8n](https://img.shields.io/badge/n8n-Workflow-FF6D5A)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB)
![Local-First](https://img.shields.io/badge/Cost-100%25%20Free%20Local-brightgreen)

An open-source, **100% free local-first AI Content Engine** built for solo creators and AI agencies. Powered by **n8n**, **Google Gemini (free tier)**, **OpenJutsu (ComfyUI)**, and **multi-platform auto-scheduling** (YouTube, Instagram, Facebook).

## Pipeline Architecture

```
[Webhook / Schedule Trigger]
        │
        ▼
[Muse AI — Gemini Free Tier] ──► Hinglish UGC Script + Viral YT Title, Description, Tags & Thumbnail Prompt
        │
        ▼
[OpenJutsu — Local ComfyUI API] ──► AI Video Character Swap / UGC Render
        │
        ▼
[Multi-Platform Uploader] ──► Auto-publish to YouTube, Instagram & Facebook
        │
        ▼
[Muse AI Tracker + Telegram] ──► Logs every job to muse-tracker.jsonl & sends status alert
```

## Quick Start (Windows — Free Local Setup)

1. **Run n8n locally:**
   ```bash
   npx n8n
   ```
   Open `http://localhost:5678` and click **Import from File** → select `workflows/heyyanixx-n8n-content-engine.json`.

2. **Set your free environment variables:**
   - `GEMINI_API_KEY` (Google AI Studio free tier)
   - `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` (from `@BotFather`)

3. **Connect OpenJutsu (Optional — requires NVIDIA GPU or Google Colab):**
   - Clone [D3voz/openjutsu](https://github.com/D3voz/openjutsu) and run ComfyUI on `http://127.0.0.1:8188`.

4. **Track your runs with Muse AI Tracker:**
   ```bash
   python scripts/muse_tracker.py
   ```

## Built By
**Anish Kumar (Heyyanixx)** — AI Automation & Web Builder  
Website: [heyyanixx.de5.net](https://heyyanixx.de5.net/) · Contact: `contact@heyyanixx.de5.net`
