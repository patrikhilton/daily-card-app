# Tarot 22 · One calm reflection a day

Group project by Patrik, Chee and Tharanga.

A calm one-minute daily ritual for busy parents. Draw one Major Arcana card a day, read a short, modern meaning, and write one line in your journal. Collect all 22 cards in your album. It's reflection, not fortune-telling.

## Features

- Sign up and log in (each user has their own saved progress)
- Draw one new card per day, only from cards you haven't collected yet
- Card page with a modern meaning, a message for parents, a reflection question and "Read more" from the tarot API
- One-line journal per card, which you can edit after saving
- Album of all 22 cards, with a streak (days in a row)
- Journal page with all your past entries, newest first
- Profile page with your stats
- Works on phone and desktop

## Tech

- React + Vite
- React Router (`/home`, `/album`, `/journal`, `/profile`)
- Sass (SCSS) with shared variables and mixins
- localStorage for saving data
- [tarotapi.dev](https://tarotapi.dev) for the traditional card meanings

## How to run it

```
git clone https://github.com/patrikhilton/daily-card-app.git
cd daily-card-app
npm install
npm run dev
```

Then open http://localhost:5173

## How data is saved

The app has no server or database. Everything is saved in the browser's localStorage:

| Key | What's saved |
| --- | --- |
| `tarot22_users_db` | All accounts (email, username, password) |
| `tarot22:session` | Who is logged in right now |
| `tarot22:progress:<email>` | One per user: album cards, today's card, streak and journal |

Data only exists in the browser where it was saved. Passwords are stored as plain text, so this is a learning project, not a real login system.

## Project structure

```
src/
  components/   Reusable parts (AlbumCard, BottomNav, ProfileMenu, AuthScreen …)
  data/         The 22 cards and their texts
  hooks/        useProgress: all game logic (draw, streak, journal)
  pages/        Page3–Page6 and ProfilePage
  styles/       _variables.scss, _mixins.scss, global.scss
  utils/        Helpers for dates and saving
```

## Team rules

1. Never push directly to `main` or `Dev-Testing-Branch`.
2. Before starting work: `git checkout Dev-Testing-Branch` and `git pull`.
3. Make a new branch for each task: `git checkout -b feature/your-task`.
4. Push your branch and open a pull request into `Dev-Testing-Branch`.
5. Someone else reviews it before it gets merged.
6. When everything is tested together, `Dev-Testing-Branch` is merged into `main`.
7. Run `npm install` after switching branches or pulling.
8. Use the Sass variables (`$gold`, `$navy` …) and mixins instead of hex codes and media queries.

## Who does what

- **Tharanga:** Welcome screen, sign up and log in, session handling, page container, normalize.css and scrollbar styling
- **Chee:** Home / Draw (Page 3), Card result and journal (Page 4), profile page and menu, card texts and images, tarot API, saving progress
- **Patrik:** My album (Page 5), Journal (Page 6), bottom menu and React Router, useProgress hook, style guide (Sass variables and mixins), GitHub repo and reviews

## Card images

The 22 card pictures are from the original Rider-Waite tarot deck (1909), illustrated by Pamela Colman Smith. Public domain, from Wikimedia Commons.