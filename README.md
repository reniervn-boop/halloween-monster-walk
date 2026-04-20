# 🎃 Halloween Monster Walk

An interactive Halloween neighbourhood walk app. Monsters are hidden in the neighbourhood — find them on the map, look them up in the monster index, and learn how to survive!

## Features

- **Monster Map** — photo pins on an interactive dark map; click any pin to see the sighting
- **Monster Index** — searchable encyclopedia of 10 monsters with abilities, weaknesses, and survival tips
- **Admin Panel** — password-protected upload page; click the map to place a pin and attach a photo
- **Locked to your neighbourhood** — map bounds are restricted so it can't scroll outside the area

## Quick start

### 1. Clone & install

```bash
git clone <repo-url>
cd halloween-monster-walk
npm install
```

### 2. Configure

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
- Set `ADMIN_PASSWORD` to something only you know
- Set `NEXT_PUBLIC_MAP_CENTER_LAT` / `NEXT_PUBLIC_MAP_CENTER_LNG` to your street
- Adjust the `NEXT_PUBLIC_MAP_BOUNDS_*` values to cover your walk area

### 3. Run

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

App runs on **http://localhost:3000**

## Pages

| Route | Description |
|---|---|
| `/` | Home — live stats and recent sightings |
| `/map` | Interactive sighting map |
| `/monsters` | Monster encyclopedia (search + filter) |
| `/monsters/[name]` | Full monster profile |
| `/admin` | Upload photos and pin sightings |

## Sharing with the neighbourhood

To let others access the app from their phones during the walk, run it on a machine connected to your home Wi-Fi and share your local IP address:

```bash
npm run dev -- --hostname 0.0.0.0
```

Then share `http://<your-ip>:3000` (find your IP with `ipconfig getifaddr en0` on Mac).

## Data storage

Photos are saved to `public/uploads/` and metadata to `data/photos.json` on the server. Both are git-ignored — they live only on the machine running the app.

## Monsters included

👁️ Tokoloshe · 🐺 Werewolf · 👽 Alien · 👻 Ghost · 🧛 Vampire · 🧙 Witch · 🤡 Killer Clown · 🧟 Zombie · 💀 Banshee · 🌲 Wendigo
