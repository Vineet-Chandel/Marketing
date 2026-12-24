# Orbix Promotional Video #1 (Student Side)

> **"16 tabs → 1 card."**  
> A high-energy, 60-second neo-brutalist promotional video built with **Remotion (React + TypeScript)** for [Orbix](https://theorbix.world).

---

## Output Compositions

1. **`Main` (16:9 Landscape - 1920x1080 @ 30fps, 1800 frames / 60s)**
   - Target: YouTube, Desktop Web, Presentations
   - Output File: `out/orbix-promo-16x9.mp4`

2. **`Vertical` (9:16 Vertical - 1080x1920 @ 30fps, 1800 frames / 60s)**
   - Target: Instagram Reels, YouTube Shorts, TikTok
   - Output File: `out/orbix-promo-9x16.mp4`

---

## Design System (Neo-Brutalist)

- **Colors:**
  - Yellow: `#FFE566`
  - Green: `#A2FF86`
  - Red: `#FF6B6B`
  - Blue: `#68D8D6`
  - Off-white canvas: `#FFFDF5`
  - Deep black: `#000000`
- **Borders & Shadows:** `3px - 4px` solid black borders, hard offset shadows (`4px 4px 0 #000` to `8px 8px 0 #000`), rounded corners (`12px-20px`).
- **Motion:** Spring-driven entrance animations (`damping: 10-12`), overshoot scale pops, sticker rotations (`-3° to +3°`), and celebratory confetti particle bursts on milestone moments.

---

## Storyboard & Frame Ranges (30 FPS)

| Time | Frames | Scene | Visuals & Concept |
| :--- | :--- | :--- | :--- |
| **0–4s** | `0–120` | **Hook** | Fast rapid stacking of 16 jittering platform cards: *"Your proof of work is in 16 different tabs."* |
| **4–9s** | `120–270` | **Pain** | Recruiter speech bubble *"Show me your profile"*, cursor jumping frantically between tabs, giant red `?` card: *"Where do you actually rank?"* |
| **9–14s** | `270–420` | **Reveal** | Tabs implode into center point; flash, Orbix logo slams down with confetti burst: *"Meet Orbix"* & *theorbix.world*. |
| **14–24s** | `420–720` | **16 Platforms** | 4x4 grid of authentic platform icons flying in with green connected tick pops: *"16+ platforms. 1 click each."* |
| **24–32s** | `720–960` | **Score** | Counter rolling from 0 to 7,420 / 10,000, 6 pillar bars fill up (Problem Solving, Contests, Open Source, Projects, Consistency, Writing). |
| **32–41s** | `960–1230` | **Dashboard & Analytics** | Real screen recording in browser mockup with callout stickers (*"370-day streak"*, *"Contest tracker"*, *"Solved breakdown"*, *"Trends"*), chart zoom-ins. |
| **41–48s** | `1230–1440` | **Leaderboards** | Campus leaderboard showing rank countdown (#842 → #37) with *"Rank up! Top 3% in college"* confetti explosion. |
| **48–54s** | `1440–1620` | **Events & Card** | Event registration card, live QR pass popup, followed by 3D flipping of the verified Orbix Card with LinkedIn share buttons. |
| **54–60s** | `1620–1800` | **CTA** | Finale collapse to logo, pulsating *"Get your card, free"* button, and URL *theorbix.world*. |

---

## How to Customize

### 1. Swapping Screen Recording Footage
Drop your replacement MP4 recordings directly into `public/footage/`:
- `public/footage/dashboard.mp4` — Dashboard & main profile view
- `public/footage/contests.mp4` — Contest rating history & tracker
- `public/footage/analytics.mp4` — Solved problems & topic breakdown
- `public/footage/leaderboard.mp4` — Standings & rankings
- `public/footage/events.mp4` — Campus events & chapters
- `public/footage/card.mp4` — The Orbix card view

*If any file is missing, the project gracefully falls back to a stylised placeholder mockup.*

### 2. Changing the Demo Score & Pillars
Open `src/scenes/Scene5Score.tsx`:
- Change the target number: `[0, 7420]` (e.g. change `7420` to your real score).
- Adjust pillar percentages in `PILLARS`:
  ```ts
  const PILLARS = [
    { name: "Problem Solving", score: 88, color: THEME.colors.yellow },
    { name: "Contests & Rating", score: 76, color: THEME.colors.blue },
    ...
  ];
  ```

### 3. Editing Captions & Script Timing
Open `src/components/Captions.tsx`:
- Update `SCRIPT_SECTIONS` with custom text or adjusted frame ranges.

### 4. Swapping Audio & Voice-Over
- **Background Music:** Replace `public/audio/music.mp3` with your own royalty-free track (~120 BPM).
- **Voice-Over:** Replace `public/audio/vo.mp3` with your own voice recording.

---

## Build & Preview Commands

```bash
# Launch live interactive Remotion Studio preview
npm run start

# Render 16:9 Landscape Video (out/orbix-promo-16x9.mp4)
npm run build:16x9

# Render 9:16 Vertical Video (out/orbix-promo-9x16.mp4)
npm run build:9x16

# Render both compositions
npm run build
```
