import { useEffect, useState } from "react";
import { CARDS } from "../data/cards";
import { loadProgress, saveProgress, emptyProgress, dateKey, yesterdayKey } from "../utils/storage";

// All the game logic in one place: album, today's draw, streak and journal.
// App.jsx calls: const game = useProgress(currentUser)
export function useProgress(currentUser) {
  const email = currentUser ? currentUser.email : null;

  // The progress always belongs to one email, so it can never be saved under the wrong user
  const [saved, setSaved] = useState(() => ({
    email,
    progress: email ? loadProgress(email) : emptyProgress(),
  }));

  // Another user logged in (or logged out)? Load their progress straight away
  if (saved.email !== email) {
    setSaved({ email, progress: email ? loadProgress(email) : emptyProgress() });
  }

  const progress = saved.progress;

  // Save to localStorage every time the progress changes (only when someone is logged in)
  useEffect(() => {
    if (saved.email) saveProgress(saved.email, saved.progress);
  }, [saved]);

  function updateProgress(newProgress) {
    setSaved((current) => ({ ...current, progress: newProgress }));
  }

  const today = dateKey(); // e.g. "2026-11-29"
  const drewToday = progress.lastDrawDate === today; // only one draw per day
  const drawnId = drewToday ? progress.lastCardId : null; // today's card, or null
  const collectedIds = progress.collectedIds; // the album

  // The streak only counts if the last draw was today or yesterday; otherwise it is 0
  const streakAlive = drewToday || progress.lastDrawDate === yesterdayKey();
  const streak = streakAlive ? progress.streak : 0;

  // Draws a card the player doesn't have yet
  function drawCard() {
    if (drewToday) return;

    const newCards = CARDS.filter((c) => !collectedIds.includes(c.id));
    const choices = newCards.length > 0 ? newCards : CARDS;
    const card = choices[Math.floor(Math.random() * choices.length)];

    updateProgress({
      ...progress,
      collectedIds: collectedIds.includes(card.id) ? collectedIds : [...collectedIds, card.id],
      lastDrawDate: today,
      lastCardId: card.id,
      streak: streak + 1,
    });
  }

  // Saves today's journal line (replaces it if the player saves again)
  function saveJournal(text) {
    const otherEntries = progress.journal.filter((e) => !(e.date === today && e.cardId === drawnId));
    updateProgress({
      ...progress,
      journal: [...otherEntries, { date: today, cardId: drawnId, text }],
    });
  }

  const todayEntry = progress.journal.find((e) => e.date === today && e.cardId === drawnId);

  return { progress, collectedIds, streak, drawnId, todayEntry, drawCard, saveJournal };
}