<div align="center">

<img src="./public/al-bassam-logo.svg" alt="Al-Bassam Schools" width="520" />

# 🛰️ INTERNET RESCUE HQ
### The Great Data Packet Adventure

**A complete, playable Grade 6 ICT game — built for Al-Bassam Schools.**

`React 19` · `Vite` · `TypeScript` · `Tailwind CSS 4` · `No backend required`

[**Play the game**](#-quick-start) · [**Teacher guide**](#-teacher-quick-guide) · [**Deploy to GitHub Pages**](#-publish-on-github-pages)

</div>

---

## 🚨 The story

> Emergency! The Internet Control Center needs your help! Data packets are lost, network
> connections are confused, and a mysterious imposter is hiding among the packets.
> Become an **Internet Detective** and complete five missions to save the Internet!

Students play as Internet Detectives, earn points and badges, and finish with a printable
**Internet Hero Certificate**. The whole lesson runs in 45–60 minutes, and every screen is written
in short, friendly English for 11–12 year olds.

![Game preview](https://img.shields.io/badge/5_missions-700_points-6d28d9?style=for-the-badge)
![Modes](https://img.shields.io/badge/modes-Team_%2B_Solo-0891b2?style=for-the-badge)
![Grade](https://img.shields.io/badge/grade-6-f59e0b?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-10b981?style=for-the-badge)

---

## ✨ What is inside

### Two playing modes
| Mode | How it works |
| --- | --- |
| 🤝 **Team Battle** | 1–8 teams join with a game code, each with a team name, members and avatar. Team scores add together on a team leaderboard. |
| 🦸 **Solo Hero** | Each student joins with a game code, picks a nickname + avatar, and plays independently on an individual leaderboard. |

### Five fully interactive missions (700 points)

| # | Mission | Learning objective | Points |
| --- | --- | --- | --- |
| 1 | 🕵️ **The Network Detective** | Identify LAN and WAN | 100 |
| 2 | 📦 **Rescue the Lost Data Packet** | Packets, sender/receiver, switch, router, how data travels | 150 |
| 3 | 🔎 **Identify the Digital Suspects** | Function of each network component | 100 |
| 4 | 🦸 **Activate the Internet Superpowers** | Use real Internet tools for real tasks | 200 |
| 5 | 🎯 **Catch the Data Imposter** | Use translation tools to check information | 150 |

**Mission highlights**

- **Mission 1** — teaching cards with custom SVG scenes (school lab vs. world map), 6 “LAN or WAN?” picture rounds, a matching game and a 5-question quiz with instant feedback.
- **Mission 2** — a six-helper explainer, an animated network map, and a **real interactive simulation**: write a message → cut it into 3 numbered packets → drag the correct devices (Switch → Router → Internet) into the route → send each packet with hop-by-hop animation and a progress bar → rebuild the message in order → see the original message. Includes reset, hints and wrong-answer explanations, plus a 3-problem **Network Repair Challenge**.
- **Mission 3** — “Who Am I?” riddles, match-the-device, true/false and multiple choice.
- **Mission 4** — four separate tool screens (Search Detective, Language Master, Math Genius, Currency Explorer) each with numbered steps and an **Open Tool** button. The currency answer accepts any reasonable current rate instead of one fixed number.
- **Mission 5** — five rotating imposter question sets, replayable, with an explanation after every answer.

### Scoring, badges and rewards
- Points are awarded **once per task** from fixed server-side reward tables.
- Five badges: Network Detective · Packet Rescuer · Digital Detective · Internet Superhero · Imposter Hunter.
- Ranks, live progress bars, gold/silver/bronze leaderboards and a printable certificate with score, rank, badges and date.

### Teacher dashboard (PIN protected)
Create a session · choose Team or Solo · generate a joining code · start/pause/end the game ·
lock or unlock missions · free-order mode · class progress overview · every submitted answer ·
reveal correct answers · give bonus points · reset or remove a player · demo teams for testing ·
open any certificate · export results to CSV.

### Designed for the classroom
- Large, readable type (nothing below 14px) and big buttons.
- **One task per screen**, numbered instructions and an explanation before every activity.
- Friendly feedback for every answer, with a “Try again” path.
- Calm animations only — no flashing.
- No emails, no registration, no personal data collected — nicknames only.
- Fully responsive: laptops, tablets and phones.
- Progress and identity survive a page refresh; students who re-enter the same name can continue.

---

## 🚀 Quick start

```bash
# 1. install dependencies (Node 20+ recommended)
npm install

# 2. start the game locally
npm run dev

# 3. build for production
npm run build

# 4. preview the production build
npm run preview
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

> The production build is a **single `dist/index.html`** (JS, CSS and branding are inlined), so it
> can be hosted almost anywhere — GitHub Pages, Netlify, a school intranet, or a USB stick.

---

## 📖 How to run a lesson

### Student flow
1. **START GAME** → choose **TEAM BATTLE** or **SOLO HERO**.
2. Enter the teacher’s **5-character game code**.
3. Choose a **name/team name** and an **avatar**.
4. Open **Mission 1** on the mission map.
5. Read, complete the activity, and collect points and badges.
6. Continue to the next mission, then view the leaderboard and certificate.

### Teacher quick guide
1. Open **TEACHER DASHBOARD** → **New game**.
2. Choose Team or Solo, enter your name and a 4-digit PIN.
3. Show the joining code on the board.
4. Let students join, then check the **Players** tab.
5. Use **Game** to pause/start, lock missions or change the mission order.
6. Use **Answers** to see responses and optionally reveal correct answers.
7. Use **Leaderboard** to display rankings, and **Certificates** to print awards.
8. Export the results with **⬇ Export results** (CSV) at any time.

> **Keep your PIN private.** Students only ever need the game code. Keep the game code for the duration of the lesson — it is also how students resume after a refresh.

---

## 🌐 Publish on GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Create a new repository on GitHub and push this project:

   ```bash
   git init
   git add .
   git commit -m "Internet Rescue HQ — Al-Bassam Schools"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<your-repo>.git
   git push -u origin main
   ```

2. On GitHub open **Settings → Pages** and set **Source = GitHub Actions**.
3. The workflow runs on every push to `main`: it installs, type-checks, builds and publishes `dist`.
4. Your game will be live at `https://<your-user>.github.io/<your-repo>/`.

Because the build inlines all scripts, styles and artwork, it works from a project sub-path with **no
extra base-path configuration**. Custom domain? Add it under **Settings → Pages → Custom domain**.

Every push also works as a test: the workflow fails if `npx tsc --noEmit` or `npm run build` fails.

---

## 🗂️ Project structure

```
.
├─ index.html                  # title, fonts, metadata and inline favicon
├─ public/
│  ├─ al-bassam-logo.svg       # school lock-up (mark + English + Arabic)
│  └─ al-bassam-mark.svg       # emblem only
├─ src/
│  ├─ App.tsx                  # routes + saved-session resume
│  ├─ components/
│  │  ├─ BrandLogo.tsx         # Al-Bassam emblem & wordmark (inline SVG)
│  │  ├─ illustrations.tsx     # packet characters, avatars, LAN/WAN scenes
│  │  ├─ mission.tsx           # mission shell, matching game, quiz engine
│  │  └─ ui.tsx                # buttons, cards, steps, progress, badges
│  ├─ lib/
│  │  ├─ content.ts            # mission content, riddles, quizzes, rewards
│  │  ├─ hooks.ts              # awarding + answer logging hooks
│  │  ├─ store.ts              # shared data store (persistence + live sync)
│  │  └─ types.ts              # Session, Player, progress types
│  └─ screens/
│     ├─ Home.tsx  HowTo.tsx  Join.tsx  MissionMap.tsx
│     ├─ Leaderboard.tsx       # leaderboards + printable certificate
│     ├─ Teacher.tsx           # teacher dashboard
│     └─ missions/             # Mission1–Mission5
├─ .github/workflows/deploy.yml
├─ LICENSE
└─ vite.config.ts
```

---

## 🔐 Data, scoring and privacy

- **No database secrets, no API keys, no student accounts.** The repository is safe to publish.
- Progress is stored in the browser’s shared store (`src/lib/store.ts`): `localStorage` for
  persistence plus `BroadcastChannel` and the `storage` event for live updates. Scores save
  automatically, survive a refresh, and update leaderboards in real time across tabs.
- Students never send points — the UI only calls `awardTask()`, and the point value comes from the
  fixed reward table in `src/lib/content.ts`. Awarding the same task twice is ignored.
- The teacher PIN gates the dashboard UI. It is **not** a substitute for access control: this is a
  static, front-end-only demo. For a school deployment with real cross-device sync, move the same
  helper functions in `src/lib/store.ts` to a hosted database (for example Supabase with row-level
  security) — the screens need no changes. Never commit service-role keys; use the public anon key
  with RLS policies only.

---

## 🧪 Quality checks

```bash
npx tsc --noEmit   # strict TypeScript, no errors
npm run build      # production build succeeds
```

The complete game flow was tested end-to-end in a headless browser: home → join → Mission 1 →
Mission 2 simulation and repair → Missions 3–5 → 700 points and five badges → certificate, plus the
teacher panel (pause/start, lock/unlock, bonus, certificates, CSV export, answers).

---

## 🎨 Branding

The Al-Bassam Schools emblem and wordmark are included as:
- a React component (`src/components/BrandLogo.tsx`) used on the home screen, teacher dashboard and certificate, and
- standalone SVG files in `public/` for slides, posters and the repository preview.

If the school provides an official PNG/SVG lock-up, drop it into `public/` and swap the `BassamMark`
render in `BrandLogo.tsx` for an `<img>` — everything else keeps working, including the print layout.

---

## 📄 License

Released under the **MIT License** — see [LICENSE](./LICENSE).

Educational content, artwork and the Al-Bassam Schools name/emblem © Al-Bassam Schools.
You may reuse the code for teaching; please keep the school branding when you use it in a school context.

---

<div align="center">

**Al-Bassam Schools · ICT Department**  
مدارس البسام · قسم الحاسب الآلي

Made for curious Grade 6 detectives. 🕵️‍♀️🕵️‍♂️

</div>
